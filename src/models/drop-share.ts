import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";
import { shareSchema, type Share } from "./share.js";

/**
 * The public address for one drop. Minting is idempotent: asking twice returns the same link rather
 * than retiring the one already sent.
 */
export type DropShare = {
  share: Share;
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run: DropRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropShareProperties: s.Shape<DropShare> = {
  share: shareSchema,
  run: dropRunInternalSchema,
};

export const dropShareInternalSchema: Schema<DropShare> = s.object<DropShare>(dropShareProperties, {
  additionalProperties: s.json(),
});

export const dropShareSchema: Schema<DropShare> = s.lazySchema(() =>
  s.object<DropShare>(
    {
      ...dropShareProperties,
      run: dropRunSchema,
    },
    { additionalProperties: s.json() },
  ),
);
