import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import { noneAuth } from "../core/auth/schemes.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { agentSkillsIndexInternalSchema, type AgentSkillsIndex } from "../models/agent-skills-index.js";
import { askRequestInternalSchema, type AskRequest } from "../models/ask-request.js";
import { askResponseInternalSchema, type AskResponse } from "../models/ask-response.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { v1ResponseInternalSchema, type V1Response } from "../models/v1-response.js";
import type { Servers } from "../servers.js";

/**
 * Unauthenticated index and capability discovery
 */
export class Discovery {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;

  constructor(rawClient: RawClient, servers: Servers) {
    this.#rawClient = rawClient;
    this.#servers = servers;
  }

  /**
   * Natural-language query (NLWeb)
   *
   * @remarks
   * Ask a natural-language question about the model catalogue or our published guides and get
   * Schema.org-shaped JSON results. Implements the NLWeb /ask convention
   * (github.com/microsoft/NLWeb). Read-only, no API key, keyword-routed (no LLM call), 60
   * requests/minute. Use it for discovery; use POST /v1/generate/video to actually generate. Set
   * `prefer.streaming: true` (or send `Accept: text/event-stream`) for an SSE response with
   * `start`, `result`, and `complete` events.
   *
   * @returns Ranked results
   *
   * @throws {@link Discovery.AskNaturalLanguageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  askNaturalLanguage(
    request: Discovery.AskNaturalLanguageRequest,
    options?: RequestOptions,
  ): ApiPromise<AskResponse, Discovery.AskNaturalLanguageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ask"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: askRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: askResponseInternalSchema },
        errorFactory: Discovery.AskNaturalLanguageError,
      },
      options,
    );
  }

  /**
   * Natural-language query (NLWeb, query-string form)
   *
   * @remarks
   * Identical to POST /ask, with the question supplied as the `query` query-string parameter.
   * Provided because some agent HTTP clients cannot send a request body on a discovery call.
   *
   * @returns Ranked results
   *
   * @throws {@link Discovery.AskNaturalLanguageGetError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  askNaturalLanguageGet(
    request: Discovery.AskNaturalLanguageGetRequest,
    options?: RequestOptions,
  ): ApiPromise<AskResponse, Discovery.AskNaturalLanguageGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/ask"),
        auth: noneAuth,
        pathParams: [],
        query: [{ name: "query", value: request.query, schema: s.string() }],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: askResponseInternalSchema },
        errorFactory: Discovery.AskNaturalLanguageGetError,
      },
      options,
    );
  }

  /**
   * Importable agent skills index
   *
   * @remarks
   * Agent Skills Discovery index (v0.2.0 schema): downloadable SKILL.md guides with SHA-256
   * digests, covering AI video prompt craft, 30-second UGC ad scripting, and AI video model
   * selection. Artifacts live under /agent-skills/{name}.md.
   *
   * @returns The published agent skills, each with a URL and a content digest.
   *
   * @throws {@link Discovery.GetAgentSkillsIndexError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAgentSkillsIndex(
    options?: RequestOptions,
  ): ApiPromise<AgentSkillsIndex, Discovery.GetAgentSkillsIndexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/.well-known/agent-skills/index.json"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: agentSkillsIndexInternalSchema },
        errorFactory: Discovery.GetAgentSkillsIndexError,
      },
      options,
    );
  }

  /**
   * Machine-readable API index
   *
   * @remarks
   * Unauthenticated index of the /v1 surface: endpoint list, authentication scheme, documentation
   * URL, and the MCP endpoint. The starting point for an agent that only knows the domain.
   *
   * @returns API index
   *
   * @throws {@link Discovery.GetApiIndexError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getApiIndex(options?: RequestOptions): ApiPromise<V1Response, Discovery.GetApiIndexError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1"),
        auth: noneAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: v1ResponseInternalSchema },
        errorFactory: Discovery.GetApiIndexError,
      },
      options,
    );
  }
}

export namespace Discovery {
  export type AskNaturalLanguageRequest = {
    body: AskRequest;
  };

  export class AskNaturalLanguageError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<AskNaturalLanguageError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export type AskNaturalLanguageGetRequest = {
    /** The question, in natural language */
    query: string;
  };

  export const askNaturalLanguageGetRequestSchema: Schema<AskNaturalLanguageGetRequest> = s.lazySchema(() =>
    s.object<AskNaturalLanguageGetRequest>({
      query: s.string().check(s.maxLength(500)),
    }),
  );

  export class AskNaturalLanguageGetError extends ApiError {
    declare readonly payload:
      | Declared<"error", Error>
      | Declared<"error2", Error>
      | Declared<"error3", Error>
      | Undeclared;

    static readonly errors: ErrorDecoders<AskNaturalLanguageGetError> = [
      { on: 400, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error3", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export class GetAgentSkillsIndexError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetAgentSkillsIndexError> = [
      { on: 429, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }

  export class GetApiIndexError extends ApiError {
    declare readonly payload: Declared<"error", Error> | Declared<"error2", Error> | Undeclared;

    static readonly errors: ErrorDecoders<GetApiIndexError> = [
      { on: 429, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
    ];
  }
}
