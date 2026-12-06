import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { generationAcceptedInternalSchema, type GenerationAccepted } from "../models/generation-accepted.js";
import { generationErrorSchema, type GenerationError } from "../models/generation-error.js";
import { sandboxSchema, type Sandbox } from "../models/sandbox.js";
import {
  v1GenerateImageRequestInternalSchema,
  v1GenerateImageRequestSchema,
  type V1GenerateImageRequest,
} from "../models/v1-generate-image-request.js";
import {
  v1GenerateVideoRequestInternalSchema,
  v1GenerateVideoRequestSchema,
  type V1GenerateVideoRequest,
} from "../models/v1-generate-video-request.js";
import { v1VideosResponseInternalSchema, type V1VideosResponse } from "../models/v1-videos-response.js";
import { videoInternalSchema, type Video } from "../models/video.js";
import { xSandboxSchema, type XSandbox } from "../models/xsandbox.js";
import type { Servers } from "../servers.js";

/**
 * Start and poll video/image generations (submit-and-poll)
 */
export class Generation {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Start an image generation
   *
   * @remarks
   * Generates an image. Same authentication, billing, and error conventions as video generation.
   * Model IDs come from GET /v1/models?type=image.
   *
   * **Async contract:** returns 202 with a `Location` header pointing at the poll URL; poll every
   * ~5 seconds until `status` is `completed` or `failed`. **Idempotency:** send `Idempotency-Key`
   * so a retry cannot double-charge. **Sandbox:** send `X-Sandbox: true` to rehearse without
   * spending credits.
   *
   * @returns Accepted. Poll GET /v1/videos/{id} until status is completed or failed.
   *
   * @throws {@link Generation.GenerateImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  generateImage(
    request: Generation.GenerateImageRequest,
    options?: RequestOptions,
  ): ApiPromise<GenerationAccepted, Generation.GenerateImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/generate/image"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [{ name: "sandbox", value: request.sandbox, schema: s.optional(s.lazy(() => sandboxSchema)) }],
        headers: [
          { name: "X-Sandbox", value: request.xSandbox, schema: s.optional(s.lazy(() => xSandboxSchema)) },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: v1GenerateImageRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: generationAcceptedInternalSchema },
        errorFactory: Generation.GenerateImageError,
      },
      options,
    );
  }

  /**
   * Start a video generation
   *
   * @remarks
   * Submits a video generation and returns immediately with status `generating`. Poll GET
   * /v1/videos/{id} (every ~5 seconds) until status is `completed` (video_url populated) or
   * `failed`. Credits are deducted only on success. This endpoint shares its implementation with
   * the website, so safety checks, model fallback, and credit accounting are identical; its error
   * shape is `{"error": ""}`.
   *
   * **Async contract:** returns 202 with a `Location` header pointing at the poll URL; poll every
   * ~5 seconds until `status` is `completed` or `failed`. **Idempotency:** send `Idempotency-Key`
   * so a retry cannot double-charge. **Sandbox:** send `X-Sandbox: true` to rehearse without
   * spending credits.
   *
   * @returns Accepted. Poll GET /v1/videos/{id} until status is completed or failed.
   *
   * @throws {@link Generation.GenerateVideoError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  generateVideo(
    request: Generation.GenerateVideoRequest,
    options?: RequestOptions,
  ): ApiPromise<GenerationAccepted, Generation.GenerateVideoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/generate/video"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [{ name: "sandbox", value: request.sandbox, schema: s.optional(s.lazy(() => sandboxSchema)) }],
        headers: [
          { name: "X-Sandbox", value: request.xSandbox, schema: s.optional(s.lazy(() => xSandboxSchema)) },
          { name: "Idempotency-Key", value: request.idempotencyKey, schema: s.optional(s.string()) },
        ],
        body: { kind: "json", value: request.body, schema: v1GenerateVideoRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: generationAcceptedInternalSchema },
        errorFactory: Generation.GenerateVideoError,
      },
      options,
    );
  }

  /**
   * Poll a generation
   *
   * @remarks
   * The polling half of submit-and-poll. status moves generating → completed (video_url populated)
   * or → failed (error_message populated). Videos owned by other accounts read as 404.
   *
   * @returns Video record
   *
   * @throws {@link Generation.GetVideoError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getVideo(
    request: Generation.GetVideoRequest,
    options?: RequestOptions,
  ): ApiPromise<Video, Generation.GetVideoError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/videos/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: videoInternalSchema },
        errorFactory: Generation.GetVideoError,
      },
      options,
    );
  }

  /**
   * List recent generations
   *
   * @remarks
   * Recent video generations for the account, newest first. Page by following `next_cursor` until
   * it is null.
   *
   * @returns Video list
   *
   * @throws {@link Generation.ListVideosError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listVideos(
    request: Generation.ListVideosRequest = {},
    options?: RequestOptions,
  ): ApiPromise<V1VideosResponse, Generation.ListVideosError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/videos"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.defaulted(s.int(), 20) },
          { name: "cursor", value: request.cursor, schema: s.optional(s.string()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1VideosResponseInternalSchema },
        errorFactory: Generation.ListVideosError,
      },
      options,
    );
  }
}

export namespace Generation {
  export type GenerateImageRequest = {
    /** Query-parameter form of the X-Sandbox header, for clients that cannot set headers. */
    sandbox?: Sandbox;
    /**
     * Send `true` to rehearse this call. Returns a synthetic completed generation: no provider
     * call, no credits, no history row. Validation still runs. Works without an API key, so the
     * response shape is observable before a credential exists. Documented at
     * https://aicontentdrop.com/docs/sandbox.
     */
    xSandbox?: XSandbox;
    /**
     * Client-generated key (max 200 characters). A retry with the same key returns the FIRST
     * response instead of starting a second generation. The same key with a different body is a
     * 409. Keys are retained 24 hours.
     */
    idempotencyKey?: string;
    body: V1GenerateImageRequest;
  };

  export const generateImageRequestSchema: Schema<GenerateImageRequest> = s.lazySchema(() =>
    s.object<GenerateImageRequest>({
      sandbox: s.optional(s.lazy(() => sandboxSchema)),
      xSandbox: s.optional(s.lazy(() => xSandboxSchema)),
      idempotencyKey: s.optional(s.string().check(s.maxLength(200))),
      body: v1GenerateImageRequestSchema,
    }),
  );

  export class GenerateImageError extends ApiError {
    declare readonly payload:
      | Declared<"generationError", GenerationError>
      | Declared<"error", Error>
      | Declared<"generationError2", GenerationError>
      | Declared<"generationError3", GenerationError>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateImageError> = [
      { on: 400, kind: "generationError", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 402, kind: "generationError2", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 409, kind: "generationError3", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type GenerateVideoRequest = {
    /** Query-parameter form of the X-Sandbox header, for clients that cannot set headers. */
    sandbox?: Sandbox;
    /**
     * Send `true` to rehearse this call. Returns a synthetic completed generation: no provider
     * call, no credits, no history row. Validation still runs. Works without an API key, so the
     * response shape is observable before a credential exists. Documented at
     * https://aicontentdrop.com/docs/sandbox.
     */
    xSandbox?: XSandbox;
    /**
     * Client-generated key (max 200 characters). A retry with the same key returns the FIRST
     * response instead of starting a second generation. The same key with a different body is a
     * 409. Keys are retained 24 hours.
     */
    idempotencyKey?: string;
    body: V1GenerateVideoRequest;
  };

  export const generateVideoRequestSchema: Schema<GenerateVideoRequest> = s.lazySchema(() =>
    s.object<GenerateVideoRequest>({
      sandbox: s.optional(s.lazy(() => sandboxSchema)),
      xSandbox: s.optional(s.lazy(() => xSandboxSchema)),
      idempotencyKey: s.optional(s.string().check(s.maxLength(200))),
      body: v1GenerateVideoRequestSchema,
    }),
  );

  export class GenerateVideoError extends ApiError {
    declare readonly payload:
      | Declared<"generationError", GenerationError>
      | Declared<"error", Error>
      | Declared<"generationError2", GenerationError>
      | Declared<"generationError3", GenerationError>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GenerateVideoError> = [
      { on: 400, kind: "generationError", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 402, kind: "generationError2", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 409, kind: "generationError3", decode: { kind: "json", schema: generationErrorSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type GetVideoRequest = {
    id: string;
  };

  export class GetVideoError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Declared<"error4", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetVideoError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error4", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type ListVideosRequest = {
    /** @default 20 */
    limit?: number;
    /**
     * Opaque cursor from a previous response`s `next_cursor`. Preferred over offset: stable while
     * the list grows.
     */
    cursor?: string;
    /**
     * Legacy offset paging. Kept for existing clients; prefer `cursor`, which does not skip or
     * duplicate rows when new generations arrive mid-scan.
     *
     * @deprecated
     *
     * @default 0
     */
    offset?: number;
  };

  export const listVideosRequestSchema: Schema<ListVideosRequest> = s.lazySchema(() =>
    s.object<ListVideosRequest>({
      limit: s.defaulted(s.int().check(s.gte(1), s.lte(100)), 20),
      cursor: s.optional(s.string()),
      offset: s.defaulted(s.int().check(s.gte(0)), 0),
    }),
  );

  export class ListVideosError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListVideosError> = [
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
