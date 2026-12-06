import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { v1BatchRequestInternalSchema, type V1BatchRequest } from "../models/v1-batch-request.js";
import { v1BatchResponseSchema, type V1BatchResponse } from "../models/v1-batch-response.js";
import type { Servers } from "../servers.js";

/**
 * Run many read operations in one request instead of looping.
 */
export class Batch {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Run several read operations in one request
   *
   * @remarks
   * Dispatches up to 20 GET operations against the public read surface and returns their results in
   * one envelope, so an agent acting on many items does not spend one request per item.
   *
   * **Reads only.** Generation is deliberately not batchable: a partial failure in a batch of
   * money-spending calls leaves credits nobody can account for, so each generation keeps its own
   * request and its own `Idempotency-Key`.
   *
   * **Per-item status.** An operation that fails carries its own `status` and `error`; the envelope
   * is still 200. No API key is required for the paths it accepts.
   *
   * @returns Every operation was dispatched. Inspect each result for its own status.
   *
   * @throws {@link Batch.RunBatchError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  runBatch(
    request: Batch.RunBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<V1BatchResponse, Batch.RunBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/batch"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1BatchRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: v1BatchResponseSchema },
        errorFactory: Batch.RunBatchError,
      },
      options,
    );
  }
}

export namespace Batch {
  export type RunBatchRequest = {
    body: V1BatchRequest;
  };

  export class RunBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<RunBatchError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
