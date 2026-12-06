import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** 200 from POST /agent/auth/claim — a refreshed token for an already-registered client. */
export type AgentTokenClaim = {
  accessToken: string;
  /** @default "Bearer" */
  tokenType?: "Bearer";
  expiresIn: number;
  expiresAt?: number;
  /** @default "read" */
  scope?: "read";
  documentation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentTokenClaimProperties: s.Shape<AgentTokenClaim> = {
  accessToken: s.string(),
  tokenType: s.defaulted(s.literal("Bearer"), "Bearer"),
  expiresIn: s.int(),
  expiresAt: s.optional(s.int()),
  scope: s.defaulted(s.literal("read"), "read"),
  documentation: s.optional(s.string()),
  _keysMap: {
    accessToken: "access_token",
    tokenType: "token_type",
    expiresIn: "expires_in",
    expiresAt: "expires_at",
  },
};

export const agentTokenClaimInternalSchema: Schema<AgentTokenClaim> = s.object<AgentTokenClaim>(
  agentTokenClaimProperties,
  { additionalProperties: s.json() },
);

export const agentTokenClaimSchema: Schema<AgentTokenClaim> = s.lazySchema(() =>
  s.object<AgentTokenClaim>(
    {
      ...agentTokenClaimProperties,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
