import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mcpInternalSchema, mcpSchema, type Mcp } from "./mcp.js";

export type V1Response = {
  name?: string;
  version?: string;
  documentation?: string;
  authentication?: string;
  endpoints?: Record<string, string>;
  mcp?: Mcp;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1ResponseProperties: s.Shape<V1Response> = {
  name: s.optional(s.string()),
  version: s.optional(s.string()),
  documentation: s.optional(s.string()),
  authentication: s.optional(s.string()),
  endpoints: s.optional(s.record(s.string(), s.string())),
  mcp: s.optional(s.lazy(() => mcpInternalSchema)),
};

export const v1ResponseInternalSchema: Schema<V1Response> = s.object<V1Response>(v1ResponseProperties, {
  additionalProperties: s.json(),
});

export const v1ResponseSchema: Schema<V1Response> = s.lazySchema(() =>
  s.object<V1Response>(
    {
      ...v1ResponseProperties,
      documentation: s.optional(s.string().check(s.url())),
      mcp: s.optional(s.lazy(() => mcpSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
