import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindDropTaskSchema, type KindDropTask } from "./kind-drop-task.js";
import { phaseSchema, type Phase } from "./phase.js";
import { statusDropTaskSchema, type StatusDropTask } from "./status-drop-task.js";
import { outputDropTaskOneOfSchema, type OutputDropTaskOneOf } from "./unions/output-drop-task-one-of.js";

/**
 * One step of a drop. A step that can charge credits is parked in `waiting_approval` with `quoteId`
 * set until it is answered; the inputs and outputs a producer saw are not part of this projection.
 */
export type DropTask = {
  id: string;
  runId: string;
  kind: KindDropTask;
  phase: Phase;
  status: StatusDropTask;
  quoteId: string | null;
  creditsUsed: number;
  error: string | null;
  /**
   * Whether the step began: it started running, or a job exists for it. A submitted render can read
   * `queued` between checks; this stays true.
   */
  started: boolean;
  /**
   * Parked until its owner comes back with a credential that may spend. A key without the
   * `generations:create` scope cannot move it; read the drop with one that can, or from the
   * website.
   */
  waitingForCredential: boolean;
  /**
   * Only on a retry a review proposed: the id of the step whose piece it makes again. It waits for
   * approval with its own quote like any other step.
   */
  retryOf?: string;
  /**
   * Only on an episode step (`produce.drama`) or a recreation step (`analyze.reference`,
   * `plan.shotlist`, `produce.recreate`): which project or recreation it works on, and whether the
   * step adopted one it found. No other step carries an output.
   */
  output?: OutputDropTaskOneOf;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropTaskSchema: Schema<DropTask> = s.object<DropTask>(
  {
    id: s.string(),
    runId: s.string(),
    kind: kindDropTaskSchema,
    phase: phaseSchema,
    status: statusDropTaskSchema,
    quoteId: s.nullable(s.string()),
    creditsUsed: s.float64(),
    error: s.nullable(s.string()),
    started: s.boolean(),
    waitingForCredential: s.boolean(),
    retryOf: s.optional(s.string()),
    output: s.optional(s.lazy(() => outputDropTaskOneOfSchema)),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    _keysMap: {
      retryOf: "retry_of",
    },
  },
  { additionalProperties: s.json() },
);
