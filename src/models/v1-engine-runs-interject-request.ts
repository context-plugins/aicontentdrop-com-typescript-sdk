import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1EngineRunsInterjectRequest = {
  /** What to fold into the current step. */
  text: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsInterjectRequestProperties: s.Shape<V1EngineRunsInterjectRequest> = {
  text: s.string(),
};

export const v1EngineRunsInterjectRequestInternalSchema: Schema<V1EngineRunsInterjectRequest> =
  s.object<V1EngineRunsInterjectRequest>(v1EngineRunsInterjectRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsInterjectRequestSchema: Schema<V1EngineRunsInterjectRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsInterjectRequest>(
    {
      ...v1EngineRunsInterjectRequestProperties,
      text: s.string().check(s.minLength(1), s.maxLength(4000)),
    },
    { additionalProperties: s.json() },
  ),
);
