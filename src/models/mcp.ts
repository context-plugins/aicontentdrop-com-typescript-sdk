import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Mcp = {
  endpoint?: string;
  transport?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const mcpProperties: s.Shape<Mcp> = {
  endpoint: s.optional(s.string()),
  transport: s.optional(s.string()),
};

export const mcpInternalSchema: Schema<Mcp> = s.object<Mcp>(mcpProperties, {
  additionalProperties: s.json(),
});

export const mcpSchema: Schema<Mcp> = s.lazySchema(() =>
  s.object<Mcp>(
    {
      ...mcpProperties,
      endpoint: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
