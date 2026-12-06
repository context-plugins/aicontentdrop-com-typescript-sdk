import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiKeySchema, type ApiKey } from "./api-key.js";

export type V1MeResponse = {
  id: string;
  username?: string | null;
  email?: string | null;
  /** Remaining credit balance */
  credits: number;
  /** free | starter | professional | ultra | enterprise_max */
  plan: string | null;
  apiKey?: ApiKey;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1MeResponseProperties: s.Shape<V1MeResponse> = {
  id: s.string(),
  username: s.optionalNullable(s.string()),
  email: s.optionalNullable(s.string()),
  credits: s.float64(),
  plan: s.nullable(s.string()),
  apiKey: s.optional(s.lazy(() => apiKeySchema)),
  _keysMap: {
    apiKey: "api_key",
  },
};

export const v1MeResponseInternalSchema: Schema<V1MeResponse> = s.object<V1MeResponse>(
  v1MeResponseProperties,
  { additionalProperties: s.json() },
);

export const v1MeResponseSchema: Schema<V1MeResponse> = s.lazySchema(() =>
  s.object<V1MeResponse>(
    {
      ...v1MeResponseProperties,
      email: s.optionalNullable(s.string().check(s.email())),
    },
    { additionalProperties: s.json() },
  ),
);
