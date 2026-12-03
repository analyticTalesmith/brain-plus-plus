import { describe, expect, it } from 'vitest';
import { InferenceConfigSchema } from '#src/inference/schemas.ts';

describe('Inference configuration contracts', () => {
    const localConfig = {
        endpoint: 'http://localhost:11434/v1/chat/completions',
        model: 'qwen3:4b'
    };

    const remoteConfig = {
        endpoint: 'https://api.groq.com/openai/v1/chat/completions',
        model: 'openai/gpt-oss-20b',
        apiKey: 'test-api-key'
    };

    it.each([
        ['local unauthenticated inference', localConfig],
        ['remote authenticated inference', remoteConfig]
    ])('supports %s', (_, config) => {
        expect(
            InferenceConfigSchema.safeParse(config).success
        ).toBe(true);
    });

    it.each([
        'ftp://example.com',
        'file:///model'
    ])('rejects unsupported endpoint protocol: %s', endpoint => {
        expect(
            InferenceConfigSchema.safeParse({
                ...localConfig,
                endpoint
            }).success
        ).toBe(false);
    });

    it('rejects credentials over plaintext HTTP', () => {
        const result = InferenceConfigSchema.safeParse({
            ...localConfig,
            apiKey: 'test-api-key'
        });

        expect(result.success).toBe(false);

        if (!result.success) {
            expect(result.error.issues).toEqual(
                expect.arrayContaining([
                    expect.objectContaining({
                        path: ['endpoint']
                    })
                ])
            );
        }
    });

    it('handles malformed authenticated endpoints as validation failures', () => {
        const result = InferenceConfigSchema.safeParse({
            ...remoteConfig,
            endpoint: 'not-a-url'
        });

        expect(result.success).toBe(false);
    });
});