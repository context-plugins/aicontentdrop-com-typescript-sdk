import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";
import { dropTaskSchema, type DropTask } from "./drop-task.js";

/** The drop and the step, after the decision was recorded. */
export type DropApproved = {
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
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropApprovedProperties: s.Shape<DropApproved> = {
  run: dropRunInternalSchema,
  task: dropTaskSchema,
};

export const dropApprovedInternalSchema: Schema<DropApproved> = s.object<DropApproved>(
  dropApprovedProperties,
  { additionalProperties: s.json() },
);

export const dropApprovedSchema: Schema<DropApproved> = s.lazySchema(() =>
  s.object<DropApproved>(
    {
      ...dropApprovedProperties,
      run: dropRunSchema,
    },
    { additionalProperties: s.json() },
  ),
);
