import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { identityTypeSchema, type IdentityType } from "./identity-type.js";

export type AgentAuthRegisterRequest = {
  /** How you want to be identified in our logs */
  clientName?: string;
  identityType?: IdentityType;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentAuthRegisterRequestProperties: s.Shape<AgentAuthRegisterRequest> = {
  clientName: s.optional(s.string()),
  identityType: s.optional(s.lazy(() => identityTypeSchema)),
  _keysMap: {
    clientName: "client_name",
    identityType: "identity_type",
  },
};

export const agentAuthRegisterRequestInternalSchema: Schema<AgentAuthRegisterRequest> =
  s.object<AgentAuthRegisterRequest>(agentAuthRegisterRequestProperties, { additionalProperties: s.json() });

export const agentAuthRegisterRequestSchema: Schema<AgentAuthRegisterRequest> = s.lazySchema(() =>
  s.object<AgentAuthRegisterRequest>(
    {
      ...agentAuthRegisterRequestProperties,
      clientName: s.optional(s.string().check(s.maxLength(80))),
    },
    { additionalProperties: s.json() },
  ),
);
