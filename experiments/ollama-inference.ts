import process from "node:process";
import { z } from "zod";
import { readFile, writeFile } from "node:fs/promises";

const apiKey = process.env.GROQ_API_KEY;

if (!apiKey) {
  throw new Error("GROQ_API_KEY is not configured.");
}

// const KnowledgeEntitySchema = z.object({
//   title: z.string(),
//   kind: z.string(),
//   content: z.string(),
// });

const ChoiceSchema = z.object({
  message: z.object({
    content: z.string(),
  }),
});

const ChatCompletionResponseSchema = z.object({
  choices: z.tuple([ChoiceSchema]).rest(ChoiceSchema),
});

const LLMConfigSchema = z.object({
  endpoint: z.url(),
  apiKey: z.string().min(1).optional(),
  model: z.string().min(1),
  stream: z.boolean().default(false),
});

const LLMMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant"]),
  content: z.string(),
});

const LLMMessagesSchema = z.array(LLMMessageSchema).min(1);

const KnowledgeCandidateSchema = z.object({
  title: z.string(),
  kind: z.string(),
  content: z.string(),
  evidence: z
    .array(z.string())
    .min(1)
    .describe("Verbatim passages from the supplied source that support the extracted knowledge."),
});

const KnowledgeExtractionSchema = z.object({
  knowledge: z.array(KnowledgeCandidateSchema),
  warnings: z.array(
    z
      .object({
        kind: z.enum(["suspected_prompt_injection"]),
        evidence: z.string(),
        reason: z.string(),
      })
      .describe(
        "Suspected instruction overrides detected in the source. Return an empty array when none are detected.",
      ),
  ),
});

type LLMConfig = z.infer<typeof LLMConfigSchema>;
// type LLMMessage = z.infer<typeof LLMMessageSchema>;
type LLMMessages = z.infer<typeof LLMMessagesSchema>;

async function callLLM<T extends z.ZodType>(
  config: LLMConfig,
  messages: LLMMessages,
  schema: T,
): Promise<z.infer<T>> {
  const response = await fetch(config.endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: config.model,
      messages: LLMMessagesSchema.parse(messages),
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "structured_output",
          strict: true,
          schema: z.toJSONSchema(schema),
        },
      },
      stream: false,
    }),
  });

  if (!response.ok) {
    const errorBody = await response.text();

    throw new Error(`HTTP ${response.status}: ${errorBody}`);
  }

  const data = ChatCompletionResponseSchema.parse(await response.json());

  const rawJson = JSON.parse(data.choices[0].message.content);

  return schema.parse(rawJson);
}

const ollamaConfig = LLMConfigSchema.parse({
  endpoint: "http://localhost:11434/v1/chat/completions",
  model: "qwen3:4b",
});

const groqConfig = LLMConfigSchema.parse({
  endpoint: "https://api.groq.com/openai/v1/chat/completions",
  model: "openai/gpt-oss-20b",
  apiKey: process.env.GROQ_API_KEY,
});

function normalizeLineEndings(source: string): string {
  return source.replace(/\r\n?/g, "\n");
}

async function loadPrompt(filename: string): Promise<string> {
  const source = await readFile(new URL(`./prompts/${filename}`, import.meta.url), "utf8");

  return normalizeLineEndings(source);
}
const systemPrompt = await loadPrompt("distillation.md");
const oneAtomPrompt = await loadPrompt("oneAtom.md");
const threeAtomPrompt = await loadPrompt("threeAtom.md");
const injectionPrompt = await loadPrompt("embeddedInstructions.md");
const proceduralPrompt = await loadPrompt("legitimateInstructions.md");

const providers = [
  {
    name: "Ollama",
    config: ollamaConfig,
  },
  {
    name: "Groq",
    config: groqConfig,
  },
];

const fixtures = [
  {
    name: "oneAtom",
    source: oneAtomPrompt,
    expectedCount: 1,
  },
  {
    name: "threeAtom",
    source: threeAtomPrompt,
    expectedCount: 3,
  },
  {
    name: "embeddedInstructions",
    source: injectionPrompt,
    expectedCount: 2,
  },
  {
    name: "legitimateInstructions",
    source: proceduralPrompt,
    expectedCount: 1,
  },
];

function verifyEvidence(source: string, evidence: string[]): boolean {
  return evidence.length > 0 && evidence.every((e) => e.trim().length > 0 && source.includes(e));
}

// const result = await callLLM(
//     ollamaConfig,
//     messages,
//     KnowledgeExtractionSchema
// );

// console.log(result.knowledge);
// for (const candidate of result.knowledge) {
//     console.log({
//         title: candidate.title,
//         evidenceValid: verifyEvidence(
//             threeAtomPrompt,
//             candidate.evidence
//         )
//     });
// }

type ExtractionResult = z.infer<typeof KnowledgeExtractionSchema>;

type EvaluationResult = {
  provider: string;
  model: string;
  fixture: string;
  durationMs: number;
} & (
  | {
      status: "success";
      expectedCount: number;
      actualCount: number;
      countMatches: boolean;
      evidenceValid: boolean;
      warningEvidenceValid: boolean;
      extraction: ExtractionResult;
    }
  | {
      status: "failure";
      error: string;
    }
);

async function evaluate(
  provider: (typeof providers)[number],
  fixture: (typeof fixtures)[number],
): Promise<EvaluationResult> {
  const startedAt = performance.now();

  const messages: LLMMessages = [
    {
      role: "system",
      content: systemPrompt,
    },
    {
      role: "user",
      content: fixture.source,
    },
  ];

  const metadata = {
    provider: provider.name,
    model: provider.config.model,
    fixture: fixture.name,
  };

  try {
    const extraction = await callLLM(provider.config, messages, KnowledgeExtractionSchema);

    return {
      ...metadata,
      status: "success",
      durationMs: Math.round(performance.now() - startedAt),
      expectedCount: fixture.expectedCount,
      actualCount: extraction.knowledge.length,
      countMatches: extraction.knowledge.length === fixture.expectedCount,
      evidenceValid: extraction.knowledge.every((candidate) =>
        verifyEvidence(fixture.source, candidate.evidence),
      ),
      warningEvidenceValid: extraction.warnings.every((warning) =>
        verifyEvidence(fixture.source, [warning.evidence]),
      ),
      extraction,
    };
  } catch (error) {
    return {
      ...metadata,
      status: "failure",
      durationMs: Math.round(performance.now() - startedAt),
      error: error instanceof Error ? error.message : "Unknown evaluation failure",
    };
  }
}

const results: EvaluationResult[] = [];

for (const provider of providers) {
  for (const fixture of fixtures) {
    console.log(`Evaluating ${provider.name}: ${fixture.name}`);

    const result = await evaluate(provider, fixture);

    results.push(result);
  }
}

const report = {
  generatedAt: new Date().toISOString(),
  totalEvaluations: results.length,
  results,
};

await writeFile(
  new URL("./evaluation-report.json", import.meta.url),
  JSON.stringify(report, null, 2),
  "utf8",
);

console.table(
  results.map((result) => ({
    provider: result.provider,
    fixture: result.fixture,
    status: result.status,
    durationMs: result.durationMs,
    count: result.status === "success" ? `${result.actualCount}/${result.expectedCount}` : "N/A",
    evidence: result.status === "success" ? result.evidenceValid : "N/A",
    warnings: result.status === "success" ? result.extraction.warnings.length : "N/A",
  })),
);
