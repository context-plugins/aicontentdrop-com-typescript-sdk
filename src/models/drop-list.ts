import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";

/** The account's drops, newest first. */
export type DropList = {
  runs: DropRun[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropListProperties: s.Shape<DropList> = {
  runs: s.array(s.lazy(() => dropRunInternalSchema)),
};

export const dropListInternalSchema: Schema<DropList> = s.object<DropList>(dropListProperties, {
  additionalProperties: s.json(),
});

export const dropListSchema: Schema<DropList> = s.lazySchema(() =>
  s.object<DropList>(
    {
      ...dropListProperties,
      runs: s.array(s.lazy(() => dropRunSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
