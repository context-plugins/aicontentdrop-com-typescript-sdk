import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1EngineRunsAnswerRequest = {
  /** Optional. When given it must be the drop's current revision. */
  revision?: number;
  /** Question id to the answer, as plain strings. */
  answers: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsAnswerRequestProperties: s.Shape<V1EngineRunsAnswerRequest> = {
  revision: s.optional(s.int()),
  answers: s.record(s.string(), s.string()),
};

export const v1EngineRunsAnswerRequestInternalSchema: Schema<V1EngineRunsAnswerRequest> =
  s.object<V1EngineRunsAnswerRequest>(v1EngineRunsAnswerRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsAnswerRequestSchema: Schema<V1EngineRunsAnswerRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsAnswerRequest>(
    {
      ...v1EngineRunsAnswerRequestProperties,
      revision: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
