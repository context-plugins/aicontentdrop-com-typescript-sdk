import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentAuthRevokeRequest = {
  token: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const agentAuthRevokeRequestSchema: Schema<AgentAuthRevokeRequest> = s.object<AgentAuthRevokeRequest>(
  {
    token: s.string(),
  },
  { additionalProperties: s.json() },
);
