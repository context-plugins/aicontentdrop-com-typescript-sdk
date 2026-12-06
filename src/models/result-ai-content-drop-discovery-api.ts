import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResultAiContentDropDiscoveryApi = {
  url: string;
  name: string;
  site: string;
  /** Relevance, 0-100 */
  score: number;
  description: string;
  /** Schema.org representation of the item */
  schemaObject?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const resultAiContentDropDiscoveryApiProperties: s.Shape<ResultAiContentDropDiscoveryApi> = {
  url: s.string(),
  name: s.string(),
  site: s.string(),
  score: s.float64(),
  description: s.string(),
  schemaObject: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    schemaObject: "schema_object",
  },
};

export const resultAiContentDropDiscoveryApiInternalSchema: Schema<ResultAiContentDropDiscoveryApi> =
  s.object<ResultAiContentDropDiscoveryApi>(resultAiContentDropDiscoveryApiProperties, {
    additionalProperties: s.json(),
  });

export const resultAiContentDropDiscoveryApiSchema: Schema<ResultAiContentDropDiscoveryApi> = s.lazySchema(
  () =>
    s.object<ResultAiContentDropDiscoveryApi>(
      {
        ...resultAiContentDropDiscoveryApiProperties,
        url: s.string().check(s.url()),
      },
      { additionalProperties: s.json() },
    ),
);
