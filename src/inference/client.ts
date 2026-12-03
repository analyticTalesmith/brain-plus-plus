import { z } from "zod";

import {
  ChatCompletionResponseSchema,
  InferenceRequestDataSchema,
  type InferenceRequest,
} from "./schemas.ts";

export async function infer<T extends z.ZodType>(
  request: InferenceRequest<T>,
): Promise<z.infer<T>> {
  const { config, messages } = InferenceRequestDataSchema.parse(request);
  const { outputSchema } = request;
  const jsonSchema = z.toJSONSchema(outputSchema);

  const response = await fetch(config.endpoint, {
    method: "POST",
    redirect: "error",
    signal: AbortSignal.timeout(config.timeoutMs ?? 120_000),
    headers: {
      "Content-Type": "application/json",
      ...(config.apiKey ? { Authorization: `Bearer ${config.apiKey}` } : {}),
    },
    body: JSON.stringify({
      model: config.model,
      messages: messages,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "structured_output",
          strict: true,
          schema: jsonSchema,
        },
      },
      stream: false,
    }),
  });

  if (!response.ok) {
    throw new Error(`Inference request failed: HTTP ${response.status}`);
  }

  const data = ChatCompletionResponseSchema.parse(await response.json());

  const rawJson: unknown = JSON.parse(data.choices[0].message.content);

  return outputSchema.parse(rawJson);
}
