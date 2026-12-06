import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { signupInitiatedInternalSchema, type SignupInitiated } from "../models/signup-initiated.js";
import {
  v1AuthRegisterRequestInternalSchema,
  type V1AuthRegisterRequest,
} from "../models/v1-auth-register-request.js";
import type { Servers } from "../servers.js";

export class Authentication {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Start account creation for a human
   *
   * @remarks
   * Sends the given address a sign-in link and returns 202. The account is not usable until the
   * human clicks it — that click is what confirms the mailbox and releases the 10 free credits, and
   * it is the one step an agent cannot perform. There is deliberately NO password parameter: an
   * agent should never hold a user's password. An address that already has an account gets the same
   * response, so this cannot be used to test who is registered. Rate limited to 5 per hour per IP.
   *
   * @returns Sign-in link sent. Tell the human to click it.
   *
   * @throws {@link Authentication.InitiateSignupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  initiateSignup(
    request: Authentication.InitiateSignupRequest,
    options?: RequestOptions,
  ): ApiPromise<SignupInitiated, Authentication.InitiateSignupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/auth/register"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1AuthRegisterRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: signupInitiatedInternalSchema },
        errorFactory: Authentication.InitiateSignupError,
      },
      options,
    );
  }
}

export namespace Authentication {
  export type InitiateSignupRequest = {
    body: V1AuthRegisterRequest;
  };

  export class InitiateSignupError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<InitiateSignupError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 502, kind: "error4", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
