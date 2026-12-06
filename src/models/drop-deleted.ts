import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";

export type DropDeleted = {
  success: boolean;
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run?: DropRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropDeletedProperties: s.Shape<DropDeleted> = {
  success: s.boolean(),
  run: s.optional(s.lazy(() => dropRunInternalSchema)),
};

export const dropDeletedInternalSchema: Schema<DropDeleted> = s.object<DropDeleted>(dropDeletedProperties, {
  additionalProperties: s.json(),
});

export const dropDeletedSchema: Schema<DropDeleted> = s.lazySchema(() =>
  s.object<DropDeleted>(
    {
      ...dropDeletedProperties,
      run: s.optional(s.lazy(() => dropRunSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
