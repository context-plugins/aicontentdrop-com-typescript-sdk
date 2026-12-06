import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  agentAuthClaimRequestSchema,
  type AgentAuthClaimRequest,
} from "../models/agent-auth-claim-request.js";
import {
  agentAuthRegisterRequestInternalSchema,
  type AgentAuthRegisterRequest,
} from "../models/agent-auth-register-request.js";
import {
  agentAuthRevokeRequestSchema,
  type AgentAuthRevokeRequest,
} from "../models/agent-auth-revoke-request.js";
import {
  agentAuthRevokeResponseSchema,
  type AgentAuthRevokeResponse,
} from "../models/agent-auth-revoke-response.js";
import { agentRegistrationInternalSchema, type AgentRegistration } from "../models/agent-registration.js";
import { agentTokenClaimInternalSchema, type AgentTokenClaim } from "../models/agent-token-claim.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { v1MeResponseInternalSchema, type V1MeResponse } from "../models/v1-me-response.js";
import type { Servers } from "../servers.js";

/**
 * API-key identity and credit balance
 */
export class Account {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Exchange client credentials for a fresh token
   *
   * @remarks
   * Trade the client_id and client_secret from registration for a new 24-hour read-scoped bearer
   * token. Use this when a token expires rather than registering again.
   *
   * @returns A refreshed read-scope bearer token for an existing client.
   *
   * @throws {@link Account.ClaimAgentTokenError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  claimAgentToken(
    request: Account.ClaimAgentTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentTokenClaim, Account.ClaimAgentTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/agent/auth/claim"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: agentAuthClaimRequestSchema },
      },
      {
        success: { kind: "json", schema: agentTokenClaimInternalSchema },
        errorFactory: Account.ClaimAgentTokenError,
      },
      options,
    );
  }

  /**
   * Account and credit balance
   *
   * @remarks
   * Identity, plan, and remaining credits for the account that owns the API key, plus the key's own
   * name, scopes, and optional daily credit ceiling. The first call every integration should make —
   * it verifies the key and tells you how much budget is available.
   *
   * @returns Account details
   *
   * @throws {@link Account.GetAccountError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAccount(options?: RequestOptions): ApiPromise<V1MeResponse, Account.GetAccountError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/me"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1MeResponseInternalSchema },
        errorFactory: Account.GetAccountError,
      },
      options,
    );
  }

  /**
   * Register an agent for a read-scoped token
   *
   * @remarks
   * Self-registration for unattended agents (WorkOS auth.md `agent_auth`, identity type
   * `anonymous`). Returns a client_id/client_secret and an immediately usable read-scoped bearer
   * token. The token only raises rate limits on the public read surface — it cannot generate, spend
   * credits, or read an account. Generation needs an `acd_live_` key created by a signed-in human.
   *
   * @returns Registered. The response already contains a usable read-scope bearer token.
   *
   * @throws {@link Account.RegisterAgentError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerAgent(
    request: Account.RegisterAgentRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AgentRegistration, Account.RegisterAgentError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/agent/auth/register"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => agentAuthRegisterRequestInternalSchema)),
        },
      },
      {
        success: { kind: "json", schema: agentRegistrationInternalSchema },
        errorFactory: Account.RegisterAgentError,
      },
      options,
    );
  }

  /**
   * Revoke an agent token
   *
   * @remarks
   * Invalidate a read-scoped agent token immediately. Per RFC 7009, revoking an already-invalid
   * token is a success, not an error.
   *
   * @returns Revoked
   *
   * @throws {@link Account.RevokeAgentTokenError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  revokeAgentToken(
    request: Account.RevokeAgentTokenRequest,
    options?: RequestOptions,
  ): ApiPromise<AgentAuthRevokeResponse, Account.RevokeAgentTokenError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/agent/auth/revoke"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: agentAuthRevokeRequestSchema },
      },
      {
        success: { kind: "json", schema: agentAuthRevokeResponseSchema },
        errorFactory: Account.RevokeAgentTokenError,
      },
      options,
    );
  }
}

export namespace Account {
  export type ClaimAgentTokenRequest = {
    body: AgentAuthClaimRequest;
  };

  export class ClaimAgentTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ClaimAgentTokenError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export class GetAccountError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAccountError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type RegisterAgentRequest = {
    body?: AgentAuthRegisterRequest;
  };

  export class RegisterAgentError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterAgentError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type RevokeAgentTokenRequest = {
    body: AgentAuthRevokeRequest;
  };

  export class RevokeAgentTokenError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RevokeAgentTokenError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
