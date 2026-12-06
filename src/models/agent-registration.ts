import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityTypeSchema, type IdentityType } from "./identity-type.js";

/**
 * 201 from POST /agent/auth/register. One unauthenticated call returns a usable read-scope bearer
 * token — no email, no human, no approval.
 */
export type AgentRegistration = {
  clientId: string;
  /** Shown once. Needed only to claim the client against a real account later. */
  clientSecret?: string;
  clientName?: string;
  identityType?: IdentityType;
  /** Send as `Authorization: Bearer <token>`. */
  accessToken: string;
  /** @default "Bearer" */
  tokenType?: "Bearer";
  /** Seconds until expiry (86400). */
  expiresIn: number;
  /** Unix seconds. */
  expiresAt?: number;
  /** Read only. This token cannot spend credits. @default "read" */
  scope?: "read";
  claimUri?: string;
  revocationUri?: string;
  documentation?: string;
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentRegistrationProperties: s.Shape<AgentRegistration> = {
  clientId: s.string(),
  clientSecret: s.optional(s.string()),
  clientName: s.optional(s.string()),
  identityType: s.optional(s.lazy(() => identityTypeSchema)),
  accessToken: s.string(),
  tokenType: s.defaulted(s.literal("Bearer"), "Bearer"),
  expiresIn: s.int(),
  expiresAt: s.optional(s.int()),
  scope: s.defaulted(s.literal("read"), "read"),
  claimUri: s.optional(s.string()),
  revocationUri: s.optional(s.string()),
  documentation: s.optional(s.string()),
  note: s.optional(s.string()),
  _keysMap: {
    clientId: "client_id",
    clientSecret: "client_secret",
    clientName: "client_name",
    identityType: "identity_type",
    accessToken: "access_token",
    tokenType: "token_type",
    expiresIn: "expires_in",
    expiresAt: "expires_at",
    claimUri: "claim_uri",
    revocationUri: "revocation_uri",
  },
};

export const agentRegistrationInternalSchema: Schema<AgentRegistration> = s.object<AgentRegistration>(
  agentRegistrationProperties,
  { additionalProperties: s.json() },
);

export const agentRegistrationSchema: Schema<AgentRegistration> = s.lazySchema(() =>
  s.object<AgentRegistration>(
    {
      ...agentRegistrationProperties,
      claimUri: s.optional(s.string().check(s.url())),
      revocationUri: s.optional(s.string().check(s.url())),
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
