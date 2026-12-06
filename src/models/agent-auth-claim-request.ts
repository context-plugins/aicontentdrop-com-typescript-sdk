import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentAuthClaimRequest = {
  clientId: string;
  clientSecret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAuthClaimRequestSchema: Schema<AgentAuthClaimRequest> = s.object<AgentAuthClaimRequest>(
  {
    clientId: s.string(),
    clientSecret: s.string(),
    _keysMap: {
      clientId: "client_id",
      clientSecret: "client_secret",
    },
  },
  { additionalProperties: s.json() },
);
