import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { bucketSchema, type Bucket } from "./bucket.js";
import { wordSchema, type Word } from "./word.js";

/**
 * One counted word and the rows behind it. The count is the length of `ids` — never a scaled,
 * rounded or borrowed figure — so a caller can drill straight through to what was counted.
 */
export type DropCounter = {
  /**
   * `formats` counts the proven ad formats ranked against the brief; `analysed` never means
   * watched, so read `coverage` beside it.
   */
  word: Word;
  /** The number of ids below. */
  count: number;
  /** What was counted, in the words a person reads. */
  label: string;
  /** How it was measured, when the word alone would overstate it. */
  coverage?: string;
  /** Which bucket of this drop's artifacts the ids live in. */
  bucket: Bucket;
  ids: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropCounterSchema: Schema<DropCounter> = s.object<DropCounter>(
  {
    word: wordSchema,
    count: s.int(),
    label: s.string(),
    coverage: s.optional(s.string()),
    bucket: bucketSchema,
    ids: s.array(s.string()),
  },
  { additionalProperties: s.json() },
);
