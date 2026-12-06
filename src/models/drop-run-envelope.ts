import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropRunInternalSchema, dropRunSchema, type DropRun } from "./drop-run.js";

/** The drop after the write that was asked for. */
export type DropRunEnvelope = {
  /**
   * One drop, as every caller sees it. `phase` is a property of the drop, never a place to navigate
   * to; `revision` is bumped by every write and is what a conditional write is checked against.
   */
  run: DropRun;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropRunEnvelopeProperties: s.Shape<DropRunEnvelope> = {
  run: dropRunInternalSchema,
};

export const dropRunEnvelopeInternalSchema: Schema<DropRunEnvelope> = s.object<DropRunEnvelope>(
  dropRunEnvelopeProperties,
  { additionalProperties: s.json() },
);

export const dropRunEnvelopeSchema: Schema<DropRunEnvelope> = s.lazySchema(() =>
  s.object<DropRunEnvelope>(
    {
      ...dropRunEnvelopeProperties,
      run: dropRunSchema,
    },
    { additionalProperties: s.json() },
  ),
);
