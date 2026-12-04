import process from "node:process";
import assert from "node:assert/strict";
import { z } from "zod";

import { infer } from "#src/inference/client.ts";
import { type InferenceConfig, type InferenceMessages } from "#src/inference/schemas.ts";

const ExampleOutputSchema = z.object({
  country: z.string(),
  capital: z.string(),
});

const messages: InferenceMessages = [
  {
    role: "system",
    content: "Return the requested information accurately.",
  },
  {
    role: "user",
    content: "What is the capital of France?",
  },
];

const providers: {
  name: string;
  config: InferenceConfig;
}[] = [
  {
    name: "Ollama",
    config: {
      endpoint: "http://localhost:11434/v1/chat/completions",
      model: "qwen3:4b",
    },
  },
  {
    name: "Groq",
    config: {
      endpoint: "https://api.groq.com/openai/v1/chat/completions",
      model: "openai/gpt-oss-20b",
      apiKey: process.env.GROQ_API_KEY,
    },
  },
];

for (const provider of providers) {
  console.log(`Verifying ${provider.name}...`);

  const startedAt = performance.now();

  try {
    if (provider.name === "Groq" && !provider.config.apiKey) {
      throw new Error("GROQ_API_KEY is not configured.");
    }

    const result = await infer({
      config: provider.config,
      messages,
      outputSchema: ExampleOutputSchema,
    });

    assert.equal(result.country.toLowerCase(), "france");
    assert.equal(result.capital.toLowerCase(), "paris");

    console.log({
      provider: provider.name,
      status: "PASS",
      durationMs: Math.round(performance.now() - startedAt),
      result,
    });
  } catch (error) {
    process.exitCode = 1;

    console.error({
      provider: provider.name,
      status: "FAIL",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
