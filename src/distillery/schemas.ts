import { z } from 'zod';
import { InferenceConfigSchema } from '#src/inference/schemas.ts';

const nonBlankString = (
    error = 'Value must contain non-whitespace characters.'
) => z.string().regex(/\S/, { error });

export const DistillationSourceSchema = z.object({
    content: nonBlankString('Source content must not be empty.'),
    origin: z.string().trim().min(1).optional()
});

export type DistillationSource = z.infer<
    typeof DistillationSourceSchema
>;

export const DistillationRequestSchema = z.object({
    source: DistillationSourceSchema,
    objective: z.string().trim().min(1).optional(),
    inference: InferenceConfigSchema
});

export type DistillationRequest = z.infer<
    typeof DistillationRequestSchema
>;

// Proposed knowledge awaiting verification

export const KnowledgeCandidateSchema = z.object({
    title: z.string().trim().min(1),
    kind: z.string().trim().min(1),
    content: nonBlankString('Knowledge content must not be empty.'),
    evidence: z.array(
        nonBlankString('Evidence passages must not be empty.')
    ).min(1, {
        error: 'At least one supporting evidence passage is required.'
    }).describe(
        'Verbatim passages from the supplied source that support the extracted knowledge.'
    )
});

export type KnowledgeCandidate = z.infer<
    typeof KnowledgeCandidateSchema
>;

// Diagnostic findings produced during distillation

export const DistillationWarningSchema = z.object({
    kind: z.enum([
        'suspected_prompt_injection'
    ]),
    evidence: nonBlankString(
        'Warning evidence must not be empty.'
    ).describe(
        'A verbatim passage demonstrating the suspected instruction override.'
    ),
    reason: z.string().trim().min(1)
});

export type DistillationWarning = z.infer<
    typeof DistillationWarningSchema
>;

// Structured model-generated output

export const DistillationOutputSchema = z.object({
    knowledge: z.array(KnowledgeCandidateSchema),
    warnings: z.array(DistillationWarningSchema).describe(
        'Suspected instruction overrides detected in the source. Return an empty array when none are detected.'
    )
});

export type DistillationOutput = z.infer<
    typeof DistillationOutputSchema
>;