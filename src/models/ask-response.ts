import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaInternalSchema, metaSchema, type Meta } from "./meta.js";
import {
  resultAiContentDropDiscoveryApiInternalSchema,
  resultAiContentDropDiscoveryApiSchema,
  type ResultAiContentDropDiscoveryApi,
} from "./result-ai-content-drop-discovery-api.js";

export type AskResponse = {
  meta: Meta;
  query: string;
  results: ResultAiContentDropDiscoveryApi[];
  capabilities?: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const askResponseProperties: s.Shape<AskResponse> = {
  meta: metaInternalSchema,
  query: s.string(),
  results: s.array(s.lazy(() => resultAiContentDropDiscoveryApiInternalSchema)),
  capabilities: s.optional(s.record(s.string(), s.unknown())),
  _keysMap: {
    meta: "_meta",
  },
};

export const askResponseInternalSchema: Schema<AskResponse> = s.object<AskResponse>(askResponseProperties, {
  additionalProperties: s.json(),
});

export const askResponseSchema: Schema<AskResponse> = s.lazySchema(() =>
  s.object<AskResponse>(
    {
      ...askResponseProperties,
      meta: metaSchema,
      results: s.array(s.lazy(() => resultAiContentDropDiscoveryApiSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
