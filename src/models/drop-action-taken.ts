import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropArtifactActionSchema, type DropArtifactAction } from "./drop-artifact-action.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";
import { dropTaskSchema, type DropTask } from "./drop-task.js";

/** The drop, the step the action added, and the action as it was offered. */
export type DropActionTaken = {
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run: DropRun;
  /**
   * One step of a drop. A step that can charge credits is parked in `waiting_approval` with
   * `quoteId` set until it is answered; the inputs and outputs a producer saw are not part of this
   * projection.
   */
  task: DropTask;
  /**
   * One thing that can be done to an artifact, offered by the drop as it stands now. Send it with
   * POST /v1/engine/runs/{id}/actions/{actionId}. None charges by itself: a step that costs credits
   * is priced first and waits for approval like every other step.
   */
  action: DropArtifactAction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropActionTakenProperties: s.Shape<DropActionTaken> = {
  run: dropRunInternalSchema,
  task: dropTaskSchema,
  action: dropArtifactActionSchema,
};

export const dropActionTakenInternalSchema: Schema<DropActionTaken> = s.object<DropActionTaken>(
  dropActionTakenProperties,
  { additionalProperties: s.json() },
);

export const dropActionTakenSchema: Schema<DropActionTaken> = s.lazySchema(() =>
  s.object<DropActionTaken>(
    {
      ...dropActionTakenProperties,
      run: dropRunSchema,
    },
    { additionalProperties: s.json() },
  ),
);
