import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { plansInternalSchema, type Plans } from "../models/plans.js";
import { Type, typeSchema } from "../models/type.js";
import {
  v1ModelsCostRequestInternalSchema,
  type V1ModelsCostRequest,
} from "../models/v1-models-cost-request.js";
import {
  v1ModelsCostResponseEstimateCostBatchSchema,
  type V1ModelsCostResponseEstimateCostBatch,
} from "../models/v1-models-cost-response-estimate-cost-batch.js";
import { v1ModelsCostResponseSchema, type V1ModelsCostResponse } from "../models/v1-models-cost-response.js";
import { v1ModelsResponseSchema, type V1ModelsResponse } from "../models/v1-models-response.js";
import type { Servers } from "../servers.js";

/**
 * Model catalogue and credit-cost estimates
 */
export class Models {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Cost estimate for many models at once
   *
   * @remarks
   * Quote up to 50 model/quantity pairs in one request. Read-only — it never starts a generation.
   * An agent planning a batch would otherwise loop the single-model endpoint and spend its
   * rate-limit budget on arithmetic. A bad line returns a per-item error instead of failing the
   * whole batch.
   *
   * @returns Per-item quotes plus the batch total
   *
   * @throws {@link Models.EstimateCostBatchError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  estimateCostBatch(
    request: Models.EstimateCostBatchRequest,
    options?: RequestOptions,
  ): ApiPromise<V1ModelsCostResponseEstimateCostBatch, Models.EstimateCostBatchError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/models/cost"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1ModelsCostRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: v1ModelsCostResponseEstimateCostBatchSchema },
        errorFactory: Models.EstimateCostBatchError,
      },
      options,
    );
  }

  /**
   * Credit cost estimate for a model
   *
   * @remarks
   * Quote the credit cost of one or more generations with a model before committing. Dashed IDs are
   * normalized to underscores. No API key required; sending one is accepted and simply identifies
   * the caller.
   *
   * @returns Cost estimate
   *
   * @throws {@link Models.EstimateModelCostError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  estimateModelCost(
    request: Models.EstimateModelCostRequest,
    options?: RequestOptions,
  ): ApiPromise<V1ModelsCostResponse, Models.EstimateModelCostError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/models/{id}/cost"),
        auth: noneAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [{ name: "quantity", value: request.quantity, schema: s.defaulted(s.int(), 1) }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1ModelsCostResponseSchema },
        errorFactory: Models.EstimateModelCostError,
      },
      options,
    );
  }

  /**
   * Model catalogue with credit costs
   *
   * @remarks
   * Every generation model available on the platform with its flat per-generation credit cost.
   * Model IDs use underscores (e.g. `kling_3_0`, `veo_3_fast`); dashed forms are accepted
   * everywhere and normalized. No API key required; sending one is accepted and simply identifies
   * the caller.
   *
   * @returns Model catalogue
   *
   * @throws {@link Models.ListModelsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listModels(
    request: Models.ListModelsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V1ModelsResponse, Models.ListModelsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/models"),
        auth: noneAuth,
        pathParams: [],
        query: [
          { name: "type", value: request.type, schema: s.defaulted(typeSchema, Type.Video) },
          { name: "max_credits", value: request.maxCredits, schema: s.optional(s.float64()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1ModelsResponseSchema },
        errorFactory: Models.ListModelsError,
      },
      options,
    );
  }

  /**
   * Plans, prices, credit packs, and the free tier
   *
   * @remarks
   * Subscription plans with their monthly price and credit allocation, the one-time top-up packs,
   * and the free tier, derived from the same constants checkout bills against. No API key required.
   * Use this instead of scraping the pricing page, and /v1/models for what a credit buys on each
   * model.
   *
   * @returns Plans and prices
   *
   * @throws {@link Models.ListPlansError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listPlans(options?: RequestOptions): ApiPromise<Plans, Models.ListPlansError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/plans"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: plansInternalSchema },
        errorFactory: Models.ListPlansError,
      },
      options,
    );
  }
}

export namespace Models {
  export type EstimateCostBatchRequest = {
    body: V1ModelsCostRequest;
  };

  export class EstimateCostBatchError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<EstimateCostBatchError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type EstimateModelCostRequest = {
    /** Model ID, e.g. kling_3_0 */
    id: string;
    /** Number of generations to quote @default 1 */
    quantity?: number;
  };

  export const estimateModelCostRequestSchema: Schema<EstimateModelCostRequest> = s.lazySchema(() =>
    s.object<EstimateModelCostRequest>({
      id: s.string(),
      quantity: s.defaulted(s.int().check(s.gte(1)), 1),
    }),
  );

  export class EstimateModelCostError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<EstimateModelCostError> = [
      { on: 404, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type ListModelsRequest = {
    /** Catalogue to list @default Type.Video */
    type?: Type;
    /** Only models costing at most this many credits per generation */
    maxCredits?: number;
  };

  export class ListModelsError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListModelsError> = [
      { on: 429, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export class ListPlansError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<ListPlansError> = [
      { on: 429, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
