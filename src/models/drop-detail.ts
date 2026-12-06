import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropMessageInternalSchema, dropMessageSchema, type DropMessage } from "./drop-message.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";
import { dropTaskSchema, type DropTask } from "./drop-task.js";

/**
 * One drop read in full: the drop itself, its transcript with the narration on each line, and its
 * steps.
 */
export type DropDetail = {
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run: DropRun;
  messages: DropMessage[];
  tasks: DropTask[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropDetailProperties: s.Shape<DropDetail> = {
  run: dropRunInternalSchema,
  messages: s.array(s.lazy(() => dropMessageInternalSchema)),
  tasks: s.array(s.lazy(() => dropTaskSchema)),
};

export const dropDetailInternalSchema: Schema<DropDetail> = s.object<DropDetail>(dropDetailProperties, {
  additionalProperties: s.json(),
});

export const dropDetailSchema: Schema<DropDetail> = s.lazySchema(() =>
  s.object<DropDetail>(
    {
      ...dropDetailProperties,
      run: dropRunSchema,
      messages: s.array(s.lazy(() => dropMessageSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
