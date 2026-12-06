import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1EngineRunsProposeRequest = {
  /** The page to read. */
  url: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsProposeRequestProperties: s.Shape<V1EngineRunsProposeRequest> = {
  url: s.string(),
};

export const v1EngineRunsProposeRequestInternalSchema: Schema<V1EngineRunsProposeRequest> =
  s.object<V1EngineRunsProposeRequest>(v1EngineRunsProposeRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsProposeRequestSchema: Schema<V1EngineRunsProposeRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsProposeRequest>(
    {
      ...v1EngineRunsProposeRequestProperties,
      url: s.string().check(s.minLength(4), s.maxLength(2048), s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
