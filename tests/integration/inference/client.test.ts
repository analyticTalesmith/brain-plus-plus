import { createServer, type Server, type RequestListener } from "node:http";
import { once } from "node:events";
import { afterEach, describe, expect, it } from "vitest";
import { z } from "zod";

import { infer } from "#src/inference/client.ts";

// Test infrastructure

const servers: Server[] = [];

async function startServer(handler: RequestListener): Promise<string> {
  const server = createServer(handler);

  servers.push(server);

  server.listen(0, "127.0.0.1");

  await once(server, "listening");

  const address = server.address();

  if (!address || typeof address === "string") {
    throw new Error("Failed to resolve test server address.");
  }

  return `http://127.0.0.1:${address.port}/v1/chat/completions`;
}

afterEach(async () => {
  await Promise.all(
    servers.splice(0).map(
      (server) =>
        new Promise<void>((resolve, reject) => {
          server.close((error) => {
            if (error) {
              reject(error);
            } else {
              resolve();
            }
          });

          server.closeAllConnections();
        }),
    ),
  );
});

// Domain-independent inference fixtures

const ExampleOutputSchema = z.object({
  answer: z.string(),
  confidence: z.number(),
});

const validOutput = {
  answer: "Paris",
  confidence: 0.95,
};

function completionResponse(content: string) {
  return {
    choices: [
      {
        message: {
          content,
        },
      },
    ],
  };
}

function createRequest(endpoint: string) {
  return {
    config: {
      endpoint,
      model: "test-model",
    },
    messages: [
      {
        role: "user" as const,
        content: "What is the capital of France?",
      },
    ],
    outputSchema: ExampleOutputSchema,
  };
}

// Integration contracts

describe("Structured inference client", () => {
  it("transmits a structured inference request and returns validated output", async () => {
    let receivedMethod: string | undefined;
    let receivedContentType: string | undefined;
    let receivedAuthorization: string | undefined;
    let receivedBody = "";

    const endpoint = await startServer((request, response) => {
      receivedMethod = request.method;
      receivedContentType = request.headers["content-type"];
      receivedAuthorization = request.headers.authorization;

      request.setEncoding("utf8");

      request.on("data", (chunk: string) => {
        receivedBody += chunk;
      });

      request.on("end", () => {
        response.writeHead(200, {
          "Content-Type": "application/json",
        });

        response.end(JSON.stringify(completionResponse(JSON.stringify(validOutput))));
      });
    });

    const request = createRequest(endpoint);
    const result = await infer(request);

    expect(result).toEqual(validOutput);

    expect(receivedMethod).toBe("POST");
    expect(receivedContentType).toBe("application/json");
    expect(receivedAuthorization).toBeUndefined();

    const parsedBody: unknown = JSON.parse(receivedBody);

    expect(parsedBody).toEqual({
      model: request.config.model,
      messages: request.messages,
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "structured_output",
          strict: true,
          schema: z.toJSONSchema(ExampleOutputSchema),
        },
      },
      stream: false,
    });
  });

  it("rejects insecure authenticated requests before network access", async () => {
    let requestCount = 0;

    const endpoint = await startServer((_request, response) => {
      requestCount++;

      response.writeHead(200, {
        "Content-Type": "application/json",
      });

      response.end(JSON.stringify(completionResponse(JSON.stringify(validOutput))));
    });

    const request = createRequest(endpoint);

    await expect(
      infer({
        ...request,
        config: {
          ...request.config,
          apiKey: "test-api-key",
        },
      }),
    ).rejects.toBeInstanceOf(z.ZodError);

    expect(requestCount).toBe(0);
  });

  it("rejects unexpected redirects without contacting their destination", async () => {
    let destinationRequestCount = 0;

    const destination = await startServer((_request, response) => {
      destinationRequestCount++;

      response.writeHead(200, {
        "Content-Type": "application/json",
      });

      response.end(JSON.stringify(completionResponse(JSON.stringify(validOutput))));
    });

    const endpoint = await startServer((_request, response) => {
      response.writeHead(307, {
        Location: destination,
      });

      response.end();
    });

    await expect(infer(createRequest(endpoint))).rejects.toThrow();

    expect(destinationRequestCount).toBe(0);
  });

  it("rejects unsuccessful HTTP responses without exposing response content", async () => {
    const endpoint = await startServer((_request, response) => {
      response.writeHead(503, {
        "Content-Type": "application/json",
      });

      response.end(
        JSON.stringify({
          error: "Sensitive provider diagnostic information.",
        }),
      );
    });

    await expect(infer(createRequest(endpoint))).rejects.toThrow(
      /^Inference request failed: HTTP 503$/,
    );
  });

  it.each([
    {
      scenario: "invalid provider response envelope",
      payload: {
        choices: [],
      },
      expectedError: z.ZodError,
    },
    {
      scenario: "invalid generated JSON",
      payload: completionResponse("not valid JSON"),
      expectedError: SyntaxError,
    },
    {
      scenario: "schema-invalid generated output",
      payload: completionResponse(
        JSON.stringify({
          answer: "Paris",
          confidence: "high",
        }),
      ),
      expectedError: z.ZodError,
    },
  ])("rejects $scenario", async ({ payload, expectedError }) => {
    const endpoint = await startServer((_request, response) => {
      response.writeHead(200, {
        "Content-Type": "application/json",
      });

      response.end(JSON.stringify(payload));
    });

    await expect(infer(createRequest(endpoint))).rejects.toBeInstanceOf(expectedError);
  });

  it("terminates inference when the configured timeout is exceeded", async () => {
    const endpoint = await startServer(() => {
      // Deliberately leave the request unanswered.
    });

    const request = createRequest(endpoint);

    await expect(
      infer({
        ...request,
        config: {
          ...request.config,
          timeoutMs: 100,
        },
      }),
    ).rejects.toMatchObject({
      name: "TimeoutError",
    });
  });
});
