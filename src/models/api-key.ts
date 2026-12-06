import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ApiKey = {
  name?: string | null;
  scopes?: string[];
  /** Max credits this key may spend per UTC day; null = unlimited */
  dailyCreditLimit?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeySchema: Schema<ApiKey> = s.object<ApiKey>(
  {
    name: s.optionalNullable(s.string()),
    scopes: s.optional(s.array(s.string())),
    dailyCreditLimit: s.optionalNullable(s.int()),
    _keysMap: {
      dailyCreditLimit: "daily_credit_limit",
    },
  },
  { additionalProperties: s.json() },
);
