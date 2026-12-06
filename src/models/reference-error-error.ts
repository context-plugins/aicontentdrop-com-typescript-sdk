import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeInsufficientscopeSchema, type CodeInsufficientscope } from "./code-insufficientscope.js";
import { errorVisionUnavailableSchema, type ErrorVisionUnavailable } from "./error-vision-unavailable.js";

/**
 * A refusal from the reference routes. `error` is the code to branch on and `message` the sentence
 * a person reads. Every code except `reference_unreadable` is answered before anything is stored,
 * and `vision_unavailable`, `analysis_cap`, `reference_busy` and `insufficient_scope` before any of
 * the body is read.
 */
export type ReferenceErrorError = {
  error: ErrorVisionUnavailable;
  /** Only on `insufficient_scope`: the engine's own code for the same refusal. */
  code?: CodeInsufficientscope;
  /** What went wrong, in plain words. */
  message: string;
  /** Only on `analysis_cap`: when this account's reference reads for the day start again. */
  resetAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const referenceErrorErrorSchema: Schema<ReferenceErrorError> = s.object<ReferenceErrorError>(
  {
    error: errorVisionUnavailableSchema,
    code: s.optional(s.lazy(() => codeInsufficientscopeSchema)),
    message: s.string(),
    resetAt: s.optional(s.dateTime()),
    _keysMap: {
      resetAt: "reset_at",
    },
  },
  { additionalProperties: s.json() },
);
