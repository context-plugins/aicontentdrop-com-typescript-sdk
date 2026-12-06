import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeBriefunsupportedSchema, type CodeBriefunsupported } from "./code-briefunsupported.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";
import { dropTaskSchema, type DropTask } from "./drop-task.js";
import { requiredSchema, type Required } from "./required.js";

/**
 * The engine's own refusal envelope, on every status it answers itself, 500 included. `code` is
 * what an agent branches on; `error` is the sentence a person reads. Distinct from the
 * `{"error":{"code","message"}}` envelope the rest of /v1 uses, which is also what an account that
 * is not enabled for drops gets back.
 */
export type DropErrorError = {
  /** The machine-readable reason. */
  code: CodeBriefunsupported;
  /** What went wrong, in plain words. */
  error: string;
  /** Field-level issues, when the body failed validation. */
  details?: Record<string, unknown>[];
  /** Why a brief cannot be served as asked. */
  reasons?: string[];
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run?: DropRun;
  /**
   * On `TURN_FAILED` and `ENGINE_UNAVAILABLE` from POST /v1/engine/chat: the drop the message went
   * to.
   */
  runId?: string;
  /**
   * One step of a drop. A step that can charge credits is parked in `waiting_approval` with
   * `quoteId` set until it is answered; the inputs and outputs a producer saw are not part of this
   * projection.
   */
  task?: DropTask;
  /** Only on `DAILY_LIMIT`: when this account's count for the day opens again. */
  resetAt?: Date;
  /** Only on `PLAN_REQUIRED`: the same sentence as `error`. */
  message?: string;
  /** Only on `PLAN_REQUIRED`: the lowest plan that may start drops. */
  required?: Required;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropErrorErrorProperties: s.Shape<DropErrorError> = {
  code: codeBriefunsupportedSchema,
  error: s.string(),
  details: s.optional(s.array(s.record(s.string(), s.unknown()))),
  reasons: s.optional(s.array(s.string())),
  run: s.optional(s.lazy(() => dropRunInternalSchema)),
  runId: s.optional(s.string()),
  task: s.optional(s.lazy(() => dropTaskSchema)),
  resetAt: s.optional(s.dateTime()),
  message: s.optional(s.string()),
  required: s.optional(s.lazy(() => requiredSchema)),
  _keysMap: {
    runId: "run_id",
    resetAt: "reset_at",
  },
};

export const dropErrorErrorInternalSchema: Schema<DropErrorError> = s.object<DropErrorError>(
  dropErrorErrorProperties,
  { additionalProperties: s.json() },
);

export const dropErrorErrorSchema: Schema<DropErrorError> = s.lazySchema(() =>
  s.object<DropErrorError>(
    {
      ...dropErrorErrorProperties,
      run: s.optional(s.lazy(() => dropRunSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
