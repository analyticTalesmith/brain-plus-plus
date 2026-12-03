import { z } from "zod";

// Inference configuration
export const InferenceConfigSchema = z
  .object({
    endpoint: z.url({
      protocol: /^https?$/,
      error: "Endpoint must be a valid HTTP or HTTPS URL.",
    }),
    apiKey: z.string().min(1).optional(),
    model: z.string().min(1),
    timeoutMs: z.number().int().positive().max(2_147_483_647).optional(),
  })
  .refine((config) => !config.apiKey || URL.parse(config.endpoint)?.protocol === "https:", {
    message: "HTTPS is required when an API key is provided.",
    path: ["endpoint"],
  });

export type InferenceConfig = z.infer<typeof InferenceConfigSchema>;

// Inference input
export const InferenceMessageSchema = z.object({
  role: z.enum(["system", "user", "assistant"]),
  content: z.string(),
});

export type IferenceMessage = z.infer<typeof InferenceMessageSchema>;

export const InferenceMessagesSchema = z.array(InferenceMessageSchema).min(1);

export type InferenceMessages = z.infer<typeof InferenceMessagesSchema>;

// Provider response
export const ChatCompletionChoiceSchema = z.object({
  message: z.object({
    content: z.string(),
  }),
});

export const ChatCompletionResponseSchema = z.object({
  choices: z.tuple([ChatCompletionChoiceSchema]).rest(ChatCompletionChoiceSchema),
});

//Inference request
export const InferenceRequestDataSchema = z.object({
  config: InferenceConfigSchema,
  messages: InferenceMessagesSchema,
});

export type InferenceRequestData = z.infer<typeof InferenceRequestDataSchema>;

export type InferenceRequest<T extends z.ZodType> = InferenceRequestData & {
  outputSchema: T;
};
