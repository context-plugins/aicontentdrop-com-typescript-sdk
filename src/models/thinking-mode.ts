import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** How much effort to spend planning the turn. Depth only — it changes no capability. */
export const ThinkingMode = {
  Normal: "normal",
  Deep: "deep",
} as const;
export type ThinkingMode = (typeof ThinkingMode)[keyof typeof ThinkingMode] | (string & {});

export const thinkingModeSchema: EnumSchema<ThinkingMode> = s.enumOf<ThinkingMode>(ThinkingMode);
