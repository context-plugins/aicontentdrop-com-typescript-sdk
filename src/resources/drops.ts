import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { FileInput } from "../core/binary.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { dropActionTakenInternalSchema, type DropActionTaken } from "../models/drop-action-taken.js";
import { dropApprovedInternalSchema, type DropApproved } from "../models/drop-approved.js";
import { dropDeletedInternalSchema, type DropDeleted } from "../models/drop-deleted.js";
import { dropDetailInternalSchema, type DropDetail } from "../models/drop-detail.js";
import { dropErrorInternalSchema, type DropError } from "../models/drop-error.js";
import { dropLanesSchema, type DropLanes } from "../models/drop-lanes.js";
import { dropListInternalSchema, type DropList } from "../models/drop-list.js";
import { dropProposalInternalSchema, type DropProposal } from "../models/drop-proposal.js";
import { dropRunEnvelopeInternalSchema, type DropRunEnvelope } from "../models/drop-run-envelope.js";
import { dropShareInternalSchema, type DropShare } from "../models/drop-share.js";
import { dropTurnInternalSchema, type DropTurn } from "../models/drop-turn.js";
import { errorInternalSchema, type Error } from "../models/error.js";
import { referenceErrorSchema, type ReferenceError } from "../models/reference-error.js";
import { referenceReadInternalSchema, type ReferenceRead } from "../models/reference-read.js";
import { referenceReadyInternalSchema, type ReferenceReady } from "../models/reference-ready.js";
import { dropNotFoundInternalSchema, type DropNotFound } from "../models/unions/drop-not-found.js";
import {
  v1EngineAnalyzeResponseAnalyzeReferenceInternalSchema,
  type V1EngineAnalyzeResponseAnalyzeReference,
} from "../models/unions/v1-engine-analyze-response-analyze-reference.js";
import {
  v1EngineAnalyzeResponseInternalSchema,
  type V1EngineAnalyzeResponse,
} from "../models/unions/v1-engine-analyze-response.js";
import {
  v1EngineChatResponseInternalSchema,
  type V1EngineChatResponse,
} from "../models/unions/v1-engine-chat-response.js";
import {
  v1EngineReferencesResponseCreateReferenceInternalSchema,
  type V1EngineReferencesResponseCreateReference,
} from "../models/unions/v1-engine-references-response-create-reference.js";
import {
  v1EngineReferencesResponseInternalSchema,
  type V1EngineReferencesResponse,
} from "../models/unions/v1-engine-references-response.js";
import {
  v1EngineRunsProposeResponseInternalSchema,
  type V1EngineRunsProposeResponse,
} from "../models/unions/v1-engine-runs-propose-response.js";
import {
  v1EngineRunsResponseInternalSchema,
  type V1EngineRunsResponse,
} from "../models/unions/v1-engine-runs-response.js";
import {
  v1EngineChatRequestInternalSchema,
  v1EngineChatRequestSchema,
  type V1EngineChatRequest,
} from "../models/v1-engine-chat-request.js";
import {
  v1EngineRunsActionsRequestInternalSchema,
  v1EngineRunsActionsRequestSchema,
  type V1EngineRunsActionsRequest,
} from "../models/v1-engine-runs-actions-request.js";
import {
  v1EngineRunsAnswerRequestInternalSchema,
  type V1EngineRunsAnswerRequest,
} from "../models/v1-engine-runs-answer-request.js";
import {
  v1EngineRunsApproveRequestInternalSchema,
  type V1EngineRunsApproveRequest,
} from "../models/v1-engine-runs-approve-request.js";
import {
  v1EngineRunsInterjectRequestInternalSchema,
  type V1EngineRunsInterjectRequest,
} from "../models/v1-engine-runs-interject-request.js";
import {
  v1EngineRunsProposeRequestInternalSchema,
  type V1EngineRunsProposeRequest,
} from "../models/v1-engine-runs-propose-request.js";
import {
  v1EngineRunsReferenceClassRequestInternalSchema,
  type V1EngineRunsReferenceClassRequest,
} from "../models/v1-engine-runs-reference-class-request.js";
import {
  v1EngineRunsRequestUpdateDropInternalSchema,
  type V1EngineRunsRequestUpdateDrop,
} from "../models/v1-engine-runs-request-update-drop.js";
import {
  v1EngineRunsRequestInternalSchema,
  type V1EngineRunsRequest,
} from "../models/v1-engine-runs-request.js";
import type { Servers } from "../servers.js";

/**
 * A drop is one piece of work that runs from research through concepts, a plan, generation and
 * assembly without the caller moving it between endpoints. Available to accounts enabled for drops;
 * every path here answers `404 not_found` on an account that is not, so an unlisted caller cannot
 * tell the surface apart from one that does not exist. **One verb.** POST /v1/engine/chat is the
 * only endpoint that does work: research, concepts, a storyboard, a board, a render or a scheduled
 * post are all asked for in words, and the engine picks the phase itself. The rest read a drop or a
 * reference, answer a question, decide a spend, act on one thing a drop made, or stop it. **Nothing
 * spends without a decision.** A step that would charge credits is priced with a signed quote and
 * parked until POST /v1/engine/runs/{id}/approve answers it. The quote fixes the credit ceiling and
 * lapses after a few minutes; a lapsed quote is refused and the engine prices the step again by
 * itself, so read the drop for the current `quote_id` rather than asking for the step a second
 * time. Credits are charged only when a step succeeds. A request that could release a charge needs
 * an API key with the `generations:create` scope, and one without it is answered 403
 * `INSUFFICIENT_SCOPE`. Starting a drop needs the Professional plan or higher (402
 * `PLAN_REQUIRED`), and messages and new drops are counted per account per day (429 `DAILY_LIMIT`,
 * with `reset_at`). `X-Sandbox: true` is refused on every path here with 400 `SANDBOX_UNSUPPORTED`:
 * opening a drop costs nothing by itself, so there is nothing to rehearse. **From a reference.**
 * POST /v1/engine/analyze reads an image or a clip the caller has the rights to into words: the
 * shots, the cast, the look, any lines, and a reference class. It costs no credits, is capped per
 * account per day, needs `canvas:write` on an API key, and never returns the media (the file is
 * deleted once it is read); GET /v1/engine/references/{id} reads the words back. An image or a clip
 * of up to 30 seconds is answered with the words; a longer clip is answered 202 and read in the
 * background, and GET /v1/engine/references/{id} reaches `ready`, or `failed` with `error_message`,
 * by itself. To make something from it, send the first message to POST /v1/engine/chat with
 * `brief.reference` set to `{"kind": "upload", "url": }`: the drop takes the reading as its first
 * step, at no charge. A drop started while a long clip is still being read waits for that reading,
 * and reads the clip itself if the background reading was lost. Sending the `facts` back as
 * `brief.reference_facts` skips that step; both `brief.reference_class` and `brief.reference_facts`
 * are dropped while reference reading is off for the account. `features.reference_intake` on GET
 * /v1/engine/lanes says whether this account may send references. **Reviewed pieces.** Where
 * `features.judge` is on, each finished video, image and ad carries `review`: a 0-100 score, a
 * verdict, the reasons and the notes. A retry the review proposes is an ordinary step in `tasks`,
 * with `retry_of` naming the step it makes again; it waits for POST /v1/engine/runs/{id}/approve
 * with its own quote like every other step, and `review.retry_task_id` names it. When there is no
 * retry step, `review.offer` names another model by its product label, and the piece's `actions`
 * list carries the matching `try-model-…` action for POST /v1/engine/runs/{id}/actions/{actionId}.
 * **Live narration.** Two routes answer `text/event-stream` and are not listed as JSON operations,
 * because a function-calling client built from this document would wait on them forever: POST
 * /v1/engine/chat with any Accept other than `application/json`, and GET
 * /v1/engine/runs/{id}/stream, which re-attaches to a drop already in flight and closes by itself
 * after 30 minutes.
 */
export class Drops {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Run one action on something a drop made
   *
   * @remarks
   * Run one of the actions an artifact offers in its `actions` list on GET /v1/engine/runs/{id}:
   * for example a `try-model-…` action, which makes a finished piece again on another model. Name
   * the artifact; the action is worked out again from the drop as it is now, so one the drop no
   * longer offers is refused with 409 `ACTION_UNAVAILABLE`. Nothing here charges by itself: a step
   * that costs credits is priced first and waits for POST /v1/engine/runs/{id}/approve like every
   * other step.
   *
   * @returns The action was taken: the drop, the step it added, and the action as it was offered.
   *
   * @throws {@link Drops.ActOnDropArtifactError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  actOnDropArtifact(
    request: Drops.ActOnDropArtifactRequest,
    options?: RequestOptions,
  ): ApiPromise<DropActionTaken, Drops.ActOnDropArtifactError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/actions/{actionId}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [
          { name: "id", value: request.id, schema: s.string() },
          { name: "actionId", value: request.actionId, schema: s.string() },
        ],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsActionsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropActionTakenInternalSchema },
        errorFactory: Drops.ActOnDropArtifactError,
      },
      options,
    );
  }

  /**
   * Read a reference into words
   *
   * @remarks
   * Read an image or a clip the caller has the rights to into words: a summary, the shots, the
   * cast, the look, any lines, and a reference class with a confidence. Send the file as multipart
   * `file`, or JSON with a public https `url`; a video needs `rights`. Costs no credits; each
   * account has a daily number of reference reads, and a 429 `analysis_cap` says when they start
   * again. The media is never returned and never linked: it is held privately for this account
   * while it is read, the file itself is deleted once it is read, and only the words are kept; GET
   * /v1/engine/references/{id} reads them back. A file whose reading failed is held for the one
   * free re-read a drop's own step may make, then deleted. An image, or a clip of up to 30 seconds,
   * is read while the request waits (up to 55 seconds, or the `X-ACD-Reference-Wait-Ms` the caller
   * sent) and answered 200 with the words; a reading that outlasts the wait is answered 202
   * `analyzing` and finishes on its own. A clip longer than 30 seconds is stored, answered 202
   * `analyzing` at once, and read in the background: GET /v1/engine/references/{id} reaches
   * `ready`, or `failed` with `error_message`, by itself. A drop started from it in the meantime
   * waits for that reading as its first step, and reads the clip itself if the background reading
   * was lost; either way the day's read is the one this call took. The day's read is taken only
   * when its reading starts, after the file is checked and stored: every refusal before that point
   * (a gate, a 400, 413 or 415, a clip refused at its probe, a 503) uses none of the day's reads.
   * To make something from it, send the first message to POST /v1/engine/chat with
   * `brief.reference` set to `{"kind": "upload", "url": }`. POST /v1/engine/references is the same
   * call. Four gates answer before any of the body is read, in this order: 403 `vision_unavailable`
   * (reading references is not open on this account), 429 `analysis_cap` (no reads left today;
   * looked at, not taken), 503 `reference_busy` with `Retry-After` (every intake place is taken),
   * and 403 `insufficient_scope` (an API key without `canvas:write`, because a reference is stored
   * on the account). Then the first bytes of a file or a link's body are checked against the type
   * it was sent as, and a mismatch is 415 `unsupported_type`.
   *
   * @returns Stored and read: the words, the class and its confidence.
   *
   * @throws {@link Drops.AnalyzeReferenceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  analyzeReference(
    request: Drops.AnalyzeReferenceRequest,
    options?: RequestOptions,
  ): ApiPromise<ReferenceReady, Drops.AnalyzeReferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/analyze"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-ACD-Reference-Wait-Ms",
            value: request.xAcdReferenceWaitMs,
            schema: s.defaulted(s.int(), 55000),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "multipart",
          value: [
            { kind: "file", name: "file", value: request.file },
            { kind: "text", name: "rights", value: request.rights, schema: s.optional(s.string()) },
            { kind: "text", name: "context", value: request.context, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: referenceReadyInternalSchema },
        errorFactory: Drops.AnalyzeReferenceError,
      },
      options,
    );
  }

  /**
   * Answer the questions a drop asked
   *
   * @remarks
   * Answer the short questions a drop asked before it can plan, keyed by the question ids it gave.
   * The answers are folded into the brief and the turn continues in the background, so this returns
   * as soon as the drop has taken them rather than holding the request open; read the drop again,
   * or attach to its stream, for what happens next.
   *
   * @returns The answers were taken and the drop is working again.
   *
   * @throws {@link Drops.AnswerDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  answerDrop(
    request: Drops.AnswerDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.AnswerDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/answer"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsAnswerRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.AnswerDropError,
      },
      options,
    );
  }

  /**
   * Answer the decision a drop is waiting on
   *
   * @remarks
   * Answer the decision a drop is waiting on. This is the ONLY endpoint that lets a drop charge
   * credits: pass the `task_id` and `quote_id` exactly as the drop gives them in
   * `pending_approval`, with decision `approve` to let that one step run or `decline` to cancel it.
   * The quote fixes the credit ceiling, credits are charged only if the step succeeds, and
   * approving the same quote twice does nothing the second time. A quote that is not the one on the
   * step is refused, and so is one whose price has lapsed — in that case nothing is released and
   * the engine prices the step again by itself, so read the drop for the new `quote_id`. Approving
   * needs an API key with the `generations:create` scope.
   *
   * @returns The decision was recorded. On approve the step runs in the background; on decline it
   * is cancelled and nothing is charged.
   *
   * @throws {@link Drops.ApproveDropSpendError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  approveDropSpend(
    request: Drops.ApproveDropSpendRequest,
    options?: RequestOptions,
  ): ApiPromise<DropApproved, Drops.ApproveDropSpendError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/approve"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsApproveRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropApprovedInternalSchema },
        errorFactory: Drops.ApproveDropSpendError,
      },
      options,
    );
  }

  /**
   * Say the next thing to a drop
   *
   * @remarks
   * Say the next thing to a drop and get its answer with everything it has made. This is the only
   * verb the drop needs: research, concepts, a storyboard, a board, a render or a scheduled post
   * are all asked for in words, and the engine picks the phase itself. Without a `run_id` a new
   * drop is started from the message. Asking costs no credits; starting a drop this way needs the
   * Professional plan or higher (402 `PLAN_REQUIRED`), every message is counted per account per day
   * (429 `DAILY_LIMIT`), and a step that would charge stops for POST /v1/engine/runs/{id}/approve
   * and shows up as `pending_approval`. Send `Accept: application/json` for one settled turn; the
   * default is a stream (see the tag description). A turn that outlives the wait comes back 202 as
   * still working and keeps going; send `X-ACD-Wait-Ms` to be answered inside your own client's
   * timeout, then follow the drop with GET /v1/engine/runs/{id}. To start from a reference, read it
   * first with POST /v1/engine/analyze, then send the first message with `brief.reference: {"kind":
   * "upload", "url": }`; add `brief.reference_class` to choose the class yourself. The drop takes
   * the reading as its first step, at no charge; sending `brief.reference_facts` (the `facts` it
   * answered) skips that step. Both `brief.reference_class` and `brief.reference_facts` are dropped
   * while reference reading is off for the account.
   *
   * @returns The turn settled. `next_step` says what to do with what came back.
   *
   * @throws {@link Drops.AskDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  askDrop(request: Drops.AskDropRequest, options?: RequestOptions): ApiPromise<DropTurn, Drops.AskDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/chat"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-ACD-Wait-Ms", value: request.xAcdWaitMs, schema: s.optional(s.int()) },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "json", value: request.body, schema: v1EngineChatRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropTurnInternalSchema },
        errorFactory: Drops.AskDropError,
      },
      options,
    );
  }

  /**
   * Store and read a reference
   *
   * @remarks
   * The same call as POST /v1/engine/analyze (analyzeReference), under the resource name that GET
   * /v1/engine/references/{id} reads back. Both take the same body and give the same answers: an
   * image or a clip the caller has the rights to, read into words at no credit cost, with the media
   * never returned; the file itself is deleted once it is read, and only the words are kept.
   *
   * @returns Stored and read: the words, the class and its confidence.
   *
   * @throws {@link Drops.CreateReferenceError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createReference(
    request: Drops.CreateReferenceRequest,
    options?: RequestOptions,
  ): ApiPromise<ReferenceReady, Drops.CreateReferenceError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/references"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-ACD-Reference-Wait-Ms",
            value: request.xAcdReferenceWaitMs,
            schema: s.defaulted(s.int(), 55000),
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: {
          kind: "multipart",
          value: [
            { kind: "file", name: "file", value: request.file },
            { kind: "text", name: "rights", value: request.rights, schema: s.optional(s.string()) },
            { kind: "text", name: "context", value: request.context, schema: s.optional(s.string()) },
          ],
        },
      },
      {
        success: { kind: "json", schema: referenceReadyInternalSchema },
        errorFactory: Drops.CreateReferenceError,
      },
      options,
    );
  }

  /**
   * Delete a drop
   *
   * @remarks
   * Delete one drop and its transcript. Artifacts already delivered elsewhere — a board, a finished
   * render — are not touched. Credits already charged are not affected either; there is nothing to
   * give back, because a step only charges once it has succeeded. A drop with a paid episode or
   * recreation still running is refused with 409 `EPISODE_IN_PROGRESS` or `RECREATION_IN_PROGRESS`:
   * stop it first, then delete it once that has ended.
   *
   * @returns The drop was deleted.
   *
   * @throws {@link Drops.DeleteDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteDrop(
    request: Drops.DeleteDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropDeleted, Drops.DeleteDropError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropDeletedInternalSchema },
        errorFactory: Drops.DeleteDropError,
      },
      options,
    );
  }

  /**
   * Read one drop in full
   *
   * @remarks
   * Read one drop in full: its phase and status, everything it has made keyed by kind, the decision
   * it is waiting on if any, its board link, and its own narration of the work. Costs no credits.
   * Call this to poll while a drop is running — the decision it is waiting on is the
   * `waiting_approval` task in `tasks` together with its quote in `run.entities.quotes`. Each
   * finished video, image or ad may carry `review` (a score, a verdict, reasons and notes) and, on
   * this read only, the `actions` it offers; a retry the review proposed is a `waiting_approval`
   * task whose `retry_of` names the step it makes again. The brief at `run.entities.brief.current`
   * carries what a reference showed (`reference_class`, `reference_facts`) and the Director's notes
   * the drop planned with (`director_notes`).
   *
   * @returns The drop, its transcript and its steps.
   *
   * @throws {@link Drops.GetDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDrop(
    request: Drops.GetDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropDetail, Drops.GetDropError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropDetailInternalSchema },
        errorFactory: Drops.GetDropError,
      },
      options,
    );
  }

  /**
   * Read what was seen in a reference
   *
   * @remarks
   * Read what was seen in one stored reference, in words only: its kind, whether the reading is
   * still going (`analyzing`), done (`ready`) or did not finish (`failed`, with `error_message`),
   * the reference class with its confidence, and the facts. The media itself is never returned (the
   * file itself is deleted once it is read, and only the words are kept), and only the account that
   * stored it can read it. Costs no credits. After a 202 from POST /v1/engine/analyze, poll it
   * every 5 seconds: the reading finishes in the background, a clip longer than 30 seconds
   * included, and the status reaches `ready` or `failed` by itself.
   *
   * @returns The words read from the reference so far.
   *
   * @throws {@link Drops.GetReferenceError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getReference(
    request: Drops.GetReferenceRequest,
    options?: RequestOptions,
  ): ApiPromise<ReferenceRead, Drops.GetReferenceError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/engine/references/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: referenceReadInternalSchema },
        errorFactory: Drops.GetReferenceError,
      },
      options,
    );
  }

  /**
   * Steer a drop that is already working
   *
   * @remarks
   * Add a line to a drop that is already working, to steer the step in flight instead of waiting
   * for it to finish. It is recorded on the transcript for the next turn to read rather than
   * written to the drop, so it never fights the work in progress. A drop that has finished takes no
   * more lines.
   *
   * @returns The line was recorded.
   *
   * @throws {@link Drops.InterjectDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  interjectDrop(
    request: Drops.InterjectDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.InterjectDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/interject"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsInterjectRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.InterjectDropError,
      },
      options,
    );
  }

  /**
   * List the account's drops
   *
   * @remarks
   * List the account's drops, newest first: id, title, goal, phase, status, credits charged so far
   * and the board each one builds on. Costs no credits. Start here to pick up a drop from an
   * earlier session.
   *
   * @returns The account's drops, newest first.
   *
   * @throws {@link Drops.ListDropsError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDrops(
    request: Drops.ListDropsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DropList, Drops.ListDropsError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/engine/runs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "before", value: request.before, schema: s.optional(s.dateTime()) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropListInternalSchema },
        errorFactory: Drops.ListDropsError,
      },
      options,
    );
  }

  /**
   * List the recipes a drop can follow
   *
   * @remarks
   * List every recipe a drop can follow, as this account may use it today: its name, whether it is
   * open, why not when it is closed, and the running times it serves. The same answer says whether
   * this account may start drops at all, and which optional parts are on for it:
   * `features.reference_intake` (POST /v1/engine/analyze answers) and `features.judge` (finished
   * pieces are reviewed). Costs no credits and grants nothing: every write checks again.
   *
   * @returns The recipes, this account's access, and the parts that are on for it.
   *
   * @throws {@link Drops.ListLanesError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listLanes(options?: RequestOptions): ApiPromise<DropLanes, Drops.ListLanesError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/v1/engine/lanes"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropLanesSchema },
        errorFactory: Drops.ListLanesError,
      },
      options,
    );
  }

  /**
   * Read a page into a proposed brief
   *
   * @remarks
   * Read one pasted product page and propose the fields a drop would start from. No drop is created
   * and no credits move: the answer is a proposal to edit and then start from, so a wrong link
   * leaves nothing behind. `confidence` carries a number for every field that was judged, including
   * the ones that did not clear their threshold — a field with a number and no value means the page
   * was read and no option won. A browser can ask for the same answer as `text/event-stream` (named
   * events `live`, `proposal`, `refused`); without that Accept the answer is this JSON.
   *
   * @returns Fields read from the page, for a person to confirm.
   *
   * @throws {@link Drops.ProposeDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  proposeDrop(
    request: Drops.ProposeDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropProposal, Drops.ProposeDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/propose"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsProposeRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropProposalInternalSchema },
        errorFactory: Drops.ProposeDropError,
      },
      options,
    );
  }

  /**
   * Change a drop's reference class
   *
   * @remarks
   * Change the reference class of a drop made from a reference, when the reading got it wrong. It
   * is written on the drop's brief and steers what is planned next; the facts stay as they were
   * read and nothing already made changes. Costs no credits. While reading references is not open
   * on this account it answers 403 `vision_unavailable` before the body is read, and nothing
   * changes.
   *
   * @returns The drop after the change.
   *
   * @throws {@link Drops.SetReferenceClassError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  setReferenceClass(
    request: Drops.SetReferenceClassRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.SetReferenceClassError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/reference-class"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsReferenceClassRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.SetReferenceClassError,
      },
      options,
    );
  }

  /**
   * Mint a public link for a drop
   *
   * @remarks
   * Turn one drop into a page anyone holding the link can read. The token is the only authorisation
   * on that page, which is why it is not the drop's id. Idempotent on purpose: asking twice returns
   * the same link rather than retiring the one already sent. The page itself is never indexed and
   * never cached. The page carries what the drop made, each piece's score and the Director's notes;
   * of a reference, only where the material came from, never the reference's class or its facts.
   *
   * @returns The link for this drop.
   *
   * @throws {@link Drops.ShareDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  shareDrop(
    request: Drops.ShareDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropShare, Drops.ShareDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/share"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropShareInternalSchema },
        errorFactory: Drops.ShareDropError,
      },
      options,
    );
  }

  /**
   * Start a drop
   *
   * @remarks
   * Open a drop: one piece of work that can carry a brief from research through concepts, a plan,
   * generation and assembly. Give it the goal in a sentence. Starting one only opens it and costs
   * no credits: nothing is planned until the brief is sent to POST /v1/engine/chat with this drop's
   * `run_id`, which begins the planning. Opening a drop needs the Professional plan or higher (402
   * `PLAN_REQUIRED`) and is counted per account per day (429 `DAILY_LIMIT`). The drop may ask
   * clarifying questions before it plans, and every step that would charge credits waits for POST
   * /v1/engine/runs/{id}/approve. This endpoint takes no brief and is unchanged by the reference
   * flow: to start from a reference, send the first message to POST /v1/engine/chat with
   * `brief.reference` instead.
   *
   * @returns The drop was created. Nothing has run and nothing was charged.
   *
   * @throws {@link Drops.StartDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startDrop(
    request: Drops.StartDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.StartDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsRequestInternalSchema },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.StartDropError,
      },
      options,
    );
  }

  /**
   * Stop a drop
   *
   * @remarks
   * Stop a drop and cancel everything it has not started. A step already in flight is left to
   * finish rather than killed: it records what it made, and it is the only thing that can still
   * charge, once and only if it succeeds. Nothing else on the drop starts after this. Stop never
   * answers 409; when the drop is too busy to stop it answers 503 `STOP_BUSY` with nothing
   * cancelled, and pressing Stop again a second later works.
   *
   * @returns The drop was stopped.
   *
   * @throws {@link Drops.StopDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopDrop(
    request: Drops.StopDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.StopDropError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/stop"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.StopDropError,
      },
      options,
    );
  }

  /**
   * Revoke a drop's public link
   *
   * @remarks
   * Revoke the public link. This deletes the address rather than a permission, so a link someone
   * kept resolves to exactly the same answer as a token that was never minted.
   *
   * @returns The link was revoked.
   *
   * @throws {@link Drops.UnshareDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unshareDrop(
    request: Drops.UnshareDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropDeleted, Drops.UnshareDropError> {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}/share"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: dropDeletedInternalSchema },
        errorFactory: Drops.UnshareDropError,
      },
      options,
    );
  }

  /**
   * Rename a drop or change its credit ceiling
   *
   * @remarks
   * Change a drop's title or its credit ceiling. `revision` is required and must be the one the
   * drop currently carries, so two writers cannot silently overwrite each other. Raising
   * `budget_credits` also puts back the steps the old ceiling was holding: they are priced and
   * judged again against the new number on the next claim, which grants nothing by itself.
   *
   * @returns The drop after the change.
   *
   * @throws {@link Drops.UpdateDropError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AicontentdropComError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateDrop(
    request: Drops.UpdateDropRequest,
    options?: RequestOptions,
  ): ApiPromise<DropRunEnvelope, Drops.UpdateDropError> {
    return this.#rawClient.execute(
      {
        method: "PATCH",
        urlTemplate: this.#servers.default("/v1/engine/runs/{id}"),
        auth: this.#auth.apiKeyAuth,
        pathParams: [{ name: "id", value: request.id, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: v1EngineRunsRequestUpdateDropInternalSchema },
      },
      {
        success: { kind: "json", schema: dropRunEnvelopeInternalSchema },
        errorFactory: Drops.UpdateDropError,
      },
      options,
    );
  }
}

export namespace Drops {
  export type ActOnDropArtifactRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    /** The `id` of one entry in the artifact's `actions` list. */
    actionId: string;
    body: V1EngineRunsActionsRequest;
  };

  export const actOnDropArtifactRequestSchema: Schema<ActOnDropArtifactRequest> = s.lazySchema(() =>
    s.object<ActOnDropArtifactRequest>({
      id: s.string(),
      actionId: s.string().check(s.minLength(1)),
      body: v1EngineRunsActionsRequestSchema,
    }),
  );

  export class ActOnDropArtifactError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError3", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ActOnDropArtifactError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type AnalyzeReferenceRequest = {
    /**
     * How long to hold the request for the reading of an image or a clip of up to 30 seconds, in
     * milliseconds. Clamped to 5000-55000; without it the request waits up to 55000. When the wait
     * ends first the answer is 202 `analyzing` and the reading finishes on its own. A clip longer
     * than 30 seconds is answered 202 at once, whatever this says.
     *
     * @default 55000
     */
    xAcdReferenceWaitMs?: number;
    /**
     * The image (JPEG, PNG or WebP, up to 20 MB) or clip (MP4, MOV or WebM, up to 200 MB). One
     * file.
     */
    file: FileInput;
    /**
     * The rights declaration as JSON text, `{"basis": "own_work", "confirmed": true}`, where
     * `basis` is `own_work`, `licensed` or `permission`. Required for a video.
     */
    rights?: string;
    /** Optional: the caller's own words about the reference. */
    context?: string;
  };

  export class AnalyzeReferenceError extends ApiError {
    declare readonly payload:
      | Declared<"v1EngineAnalyzeResponse", V1EngineAnalyzeResponse>
      | Declared<"error", Error>
      | Declared<"referenceError", ReferenceError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"referenceError2", ReferenceError>
      | Declared<"referenceError3", ReferenceError>
      | Declared<"referenceError4", ReferenceError>
      | Declared<"v1EngineAnalyzeResponseAnalyzeReference", V1EngineAnalyzeResponseAnalyzeReference>
      | Declared<"dropError", DropError>
      | Declared<"referenceError5", ReferenceError>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnalyzeReferenceError> = [
      {
        on: 400,
        kind: "v1EngineAnalyzeResponse",
        decode: { kind: "json", schema: v1EngineAnalyzeResponseInternalSchema },
      },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "referenceError", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 408, kind: "referenceError2", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 413, kind: "referenceError3", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 415, kind: "referenceError4", decode: { kind: "json", schema: referenceErrorSchema } },
      {
        on: 429,
        kind: "v1EngineAnalyzeResponseAnalyzeReference",
        decode: { kind: "json", schema: v1EngineAnalyzeResponseAnalyzeReferenceInternalSchema },
      },
      { on: 500, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 503, kind: "referenceError5", decode: { kind: "json", schema: referenceErrorSchema } },
    ];
  }

  export type AnswerDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    body: V1EngineRunsAnswerRequest;
  };

  export class AnswerDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError3", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<AnswerDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type ApproveDropSpendRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    body: V1EngineRunsApproveRequest;
  };

  export class ApproveDropSpendError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError3", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ApproveDropSpendError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type AskDropRequest = {
    /**
     * With `Accept: application/json`, how long to hold the request for the turn to settle, in
     * milliseconds counted from when the request arrives. Clamped to 5000-110000; without it the
     * route holds a turn for 110 seconds. When the wait ends first the answer is 202 and the turn
     * keeps going; nothing is cancelled. Ignored on a stream.
     */
    xAcdWaitMs?: number;
    body: V1EngineChatRequest;
  };

  export const askDropRequestSchema: Schema<AskDropRequest> = s.lazySchema(() =>
    s.object<AskDropRequest>({
      xAcdWaitMs: s.optional(s.int().check(s.gte(5000), s.lte(110000))),
      body: v1EngineChatRequestSchema,
    }),
  );

  export class AskDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropError3", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError4", DropError>
      | Declared<"v1EngineChatResponse", V1EngineChatResponse>
      | Declared<"dropError5", DropError>
      | Declared<"dropError6", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<AskDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 402, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 403, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
      {
        on: 429,
        kind: "v1EngineChatResponse",
        decode: { kind: "json", schema: v1EngineChatResponseInternalSchema },
      },
      { on: 500, kind: "dropError5", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 503, kind: "dropError6", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type CreateReferenceRequest = {
    /**
     * How long to hold the request for the reading of an image or a clip of up to 30 seconds, in
     * milliseconds. Clamped to 5000-55000; without it the request waits up to 55000. When the wait
     * ends first the answer is 202 `analyzing` and the reading finishes on its own. A clip longer
     * than 30 seconds is answered 202 at once, whatever this says.
     *
     * @default 55000
     */
    xAcdReferenceWaitMs?: number;
    /**
     * The image (JPEG, PNG or WebP, up to 20 MB) or clip (MP4, MOV or WebM, up to 200 MB). One
     * file.
     */
    file: FileInput;
    /**
     * The rights declaration as JSON text, `{"basis": "own_work", "confirmed": true}`, where
     * `basis` is `own_work`, `licensed` or `permission`. Required for a video.
     */
    rights?: string;
    /** Optional: the caller's own words about the reference. */
    context?: string;
  };

  export class CreateReferenceError extends ApiError {
    declare readonly payload:
      | Declared<"v1EngineReferencesResponse", V1EngineReferencesResponse>
      | Declared<"error", Error>
      | Declared<"referenceError", ReferenceError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"referenceError2", ReferenceError>
      | Declared<"referenceError3", ReferenceError>
      | Declared<"referenceError4", ReferenceError>
      | Declared<"v1EngineReferencesResponseCreateReference", V1EngineReferencesResponseCreateReference>
      | Declared<"dropError", DropError>
      | Declared<"referenceError5", ReferenceError>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateReferenceError> = [
      {
        on: 400,
        kind: "v1EngineReferencesResponse",
        decode: { kind: "json", schema: v1EngineReferencesResponseInternalSchema },
      },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "referenceError", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 408, kind: "referenceError2", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 413, kind: "referenceError3", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 415, kind: "referenceError4", decode: { kind: "json", schema: referenceErrorSchema } },
      {
        on: 429,
        kind: "v1EngineReferencesResponseCreateReference",
        decode: { kind: "json", schema: v1EngineReferencesResponseCreateReferenceInternalSchema },
      },
      { on: 500, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 503, kind: "referenceError5", decode: { kind: "json", schema: referenceErrorSchema } },
    ];
  }

  export type DeleteDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
  };

  export class DeleteDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError2", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError3", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type GetDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
  };

  export class GetDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type GetReferenceRequest = {
    /** The `reference_id` from POST /v1/engine/analyze. */
    id: string;
  };

  export class GetReferenceError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetReferenceError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type InterjectDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    body: V1EngineRunsInterjectRequest;
  };

  export class InterjectDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError3", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<InterjectDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type ListDropsRequest = {
    /** How many to return, 1-100. Defaults to the server's page size. */
    limit?: number;
    /** Return drops updated before this timestamp, for paging. */
    before?: Date;
  };

  export const listDropsRequestSchema: Schema<ListDropsRequest> = s.lazySchema(() =>
    s.object<ListDropsRequest>({
      limit: s.optional(s.int().check(s.gte(1), s.lte(100))),
      before: s.optional(s.dateTime()),
    }),
  );

  export class ListDropsError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDropsError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export class ListLanesError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListLanesError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type ProposeDropRequest = {
    body: V1EngineRunsProposeRequest;
  };

  export class ProposeDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError2", DropError>
      | Declared<"v1EngineRunsProposeResponse", V1EngineRunsProposeResponse>
      | Declared<"dropError3", DropError>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ProposeDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 422, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      {
        on: 429,
        kind: "v1EngineRunsProposeResponse",
        decode: { kind: "json", schema: v1EngineRunsProposeResponseInternalSchema },
      },
      { on: 500, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 503, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type SetReferenceClassRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    body: V1EngineRunsReferenceClassRequest;
  };

  export class SetReferenceClassError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"referenceError", ReferenceError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError2", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError3", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<SetReferenceClassError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "referenceError", decode: { kind: "json", schema: referenceErrorSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type ShareDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
  };

  export class ShareDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<ShareDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type StartDropRequest = {
    body: V1EngineRunsRequest;
  };

  export class StartDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropError3", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"v1EngineRunsResponse", V1EngineRunsResponse>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 402, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 403, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      {
        on: 429,
        kind: "v1EngineRunsResponse",
        decode: { kind: "json", schema: v1EngineRunsResponseInternalSchema },
      },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type StopDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
  };

  export class StopDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropError3", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 503, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type UnshareDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
  };

  export class UnshareDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"error2", Error>
      | Declared<"dropError2", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnshareDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }

  export type UpdateDropRequest = {
    /** The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. */
    id: string;
    body: V1EngineRunsRequestUpdateDrop;
  };

  export class UpdateDropError extends ApiError {
    declare readonly payload:
      | Declared<"dropError", DropError>
      | Declared<"error", Error>
      | Declared<"dropError2", DropError>
      | Declared<"dropNotFound", DropNotFound>
      | Declared<"dropError3", DropError>
      | Declared<"error2", Error>
      | Declared<"dropError4", DropError>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateDropError> = [
      { on: 400, kind: "dropError", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 401, kind: "error", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 403, kind: "dropError2", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 404, kind: "dropNotFound", decode: { kind: "json", schema: dropNotFoundInternalSchema } },
      { on: 409, kind: "dropError3", decode: { kind: "json", schema: dropErrorInternalSchema } },
      { on: 429, kind: "error2", decode: { kind: "json", schema: errorInternalSchema } },
      { on: 500, kind: "dropError4", decode: { kind: "json", schema: dropErrorInternalSchema } },
    ];
  }
}
