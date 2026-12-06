import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvalModeSchema, type ApprovalMode } from "./approval-mode.js";
import { dropCounterSchema, type DropCounter } from "./drop-counter.js";
import { dropEntitiesInternalSchema, dropEntitiesSchema, type DropEntities } from "./drop-entities.js";
import { laneDropRunSchema, type LaneDropRun } from "./lane-drop-run.js";
import { phaseSchema, type Phase } from "./phase.js";
import { statusSchema, type Status } from "./status.js";

/**
 * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
 * to; `revision` is bumped by every write and is what a conditional write is checked against.
 */
export type DropRun = {
  id: string;
  title: string;
  goal: string;
  phase: Phase;
  status: Status;
  /** Which recipe this drop follows. Null while the lane is still a question. */
  lane: LaneDropRun | null;
  /**
   * `confirm_each`: the drop stops for a decision before every step that would charge credits.
   * `autonomous`: its owner set it to start priced steps that fit `budgetCredits` without asking
   * each time.
   */
  approvalMode: ApprovalMode;
  /** The credit ceiling for the whole drop, or null for none. Approving a step cannot lift it. */
  budgetCredits: number | null;
  creditsQuoted: number;
  /** Credits charged so far. Work that failed charges nothing. */
  creditsSpent: number;
  revision: number;
  /** The board this drop builds its artifacts on, once it has one. */
  canvasId: string | null;
  error: string | null;
  /**
   * Everything a drop has made, keyed by kind and then by id. An artifact enters once and is
   * referenced afterwards, so ids stay stable for the life of the drop. Instructions sent to a
   * producer, internal model ids and job references are not part of this projection and never
   * appear.
   */
  entities: DropEntities;
  counters: DropCounter[];
  /**
   * Whether this drop currently has a share link. The address itself is returned only to the POST
   * that minted it.
   */
  shared: boolean;
  /**
   * A message's turn is still being planned or committed on this drop. `status` says what the drop
   * was before that turn; while this is true, wait and read again instead of sending the message
   * again.
   */
  turnInProgress: boolean;
  /**
   * Only on GET /v1/engine/runs/{id}: credits approved for steps that made a try with nothing to
   * show for it. Whether that try was charged cannot be known yet, so they stay counted against the
   * drop's credit limit.
   */
  creditsInDoubt?: number;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropRunProperties: s.Shape<DropRun> = {
  id: s.string(),
  title: s.string(),
  goal: s.string(),
  phase: phaseSchema,
  status: statusSchema,
  lane: s.nullable(s.lazy(() => laneDropRunSchema)),
  approvalMode: approvalModeSchema,
  budgetCredits: s.nullable(s.int()),
  creditsQuoted: s.float64(),
  creditsSpent: s.float64(),
  revision: s.int(),
  canvasId: s.nullable(s.string()),
  error: s.nullable(s.string()),
  entities: dropEntitiesInternalSchema,
  counters: s.array(s.lazy(() => dropCounterSchema)),
  shared: s.boolean(),
  turnInProgress: s.boolean(),
  creditsInDoubt: s.optional(s.float64()),
  createdAt: s.dateTime(),
  updatedAt: s.dateTime(),
};

export const dropRunInternalSchema: Schema<DropRun> = s.object<DropRun>(dropRunProperties, {
  additionalProperties: s.json(),
});

export const dropRunSchema: Schema<DropRun> = s.lazySchema(() =>
  s.object<DropRun>(
    {
      ...dropRunProperties,
      entities: dropEntitiesSchema,
    },
    { additionalProperties: s.json() },
  ),
);
