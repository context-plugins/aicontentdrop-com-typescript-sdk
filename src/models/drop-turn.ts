import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropEntitiesInternalSchema, dropEntitiesSchema, type DropEntities } from "./drop-entities.js";
import { dropPendingApprovalSchema, type DropPendingApproval } from "./drop-pending-approval.js";
import { dropQuestionSchema, type DropQuestion } from "./drop-question.js";
import { phaseSchema, type Phase } from "./phase.js";
import { statusSchema, type Status } from "./status.js";

/**
 * One settled turn: what the drop said, everything it has made, and the decision it is now waiting
 * on, if any.
 */
export type DropTurn = {
  runId: string;
  phase: Phase;
  status: Status;
  /** What the drop said back. Empty when the turn outlived its window and was answered 202. */
  answer: string;
  /**
   * Everything a drop has made, keyed by kind and then by id. An artifact enters once and is
   * referenced afterwards, so ids stay stable for the life of the drop. Instructions sent to a
   * producer, internal model ids and job references are not part of this projection and never
   * appear.
   */
  artifacts: DropEntities;
  /**
   * The decision a drop is waiting on. Pass `task_id` and `quote_id` back exactly as given to POST
   * /v1/engine/runs/{id}/approve. The quote fixes the credit ceiling for that one step and lapses
   * at `expires_at`; once it lapses the engine prices the step again by itself, and `quote_id` is
   * null until the new price lands.
   */
  pendingApproval?: DropPendingApproval;
  /** Present when the drop needs the brief settled before it plans. */
  questions?: DropQuestion[];
  /** What to do next, in plain words, so a caller never has to infer it from the status. */
  nextStep: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropTurnProperties: s.Shape<DropTurn> = {
  runId: s.string(),
  phase: phaseSchema,
  status: statusSchema,
  answer: s.string(),
  artifacts: dropEntitiesInternalSchema,
  pendingApproval: s.optional(s.lazy(() => dropPendingApprovalSchema)),
  questions: s.optional(s.array(s.lazy(() => dropQuestionSchema))),
  nextStep: s.string(),
  _keysMap: {
    runId: "run_id",
    pendingApproval: "pending_approval",
    nextStep: "next_step",
  },
};

export const dropTurnInternalSchema: Schema<DropTurn> = s.object<DropTurn>(dropTurnProperties, {
  additionalProperties: s.json(),
});

export const dropTurnSchema: Schema<DropTurn> = s.lazySchema(() =>
  s.object<DropTurn>(
    {
      ...dropTurnProperties,
      artifacts: dropEntitiesSchema,
    },
    { additionalProperties: s.json() },
  ),
);
