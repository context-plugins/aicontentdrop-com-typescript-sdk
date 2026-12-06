import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `formats` counts the proven ad formats ranked against the brief; `analysed` never means watched,
 * so read `coverage` beside it.
 */
export const Word = {
  Retrieved: "retrieved",
  Analysed: "analysed",
  Formats: "formats",
  Selected: "selected",
  Generated: "generated",
  Checked: "checked",
} as const;
export type Word = (typeof Word)[keyof typeof Word] | (string & {});

export const wordSchema: EnumSchema<Word> = s.enumOf<Word>(Word);
