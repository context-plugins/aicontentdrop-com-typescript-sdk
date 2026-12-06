import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Error shape of the generation endpoints (shared with the website UI). */
export type GenerationError = {
  /** Human-readable message */
  error: string;
  /** Optional machine-readable code, e.g. INVALID_BILLING_MODE */
  code?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const generationErrorSchema: Schema<GenerationError> = s.object<GenerationError>(
  {
    error: s.string(),
    code: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
