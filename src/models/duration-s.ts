import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Running time in seconds. A still image has none. */
export const DurationS = {
  _5: 5,
  _10: 10,
  _15: 15,
  _20: 20,
  _30: 30,
  _60: 60,
} as const;
export type DurationS = (typeof DurationS)[keyof typeof DurationS] | (number & {});

export const durationSSchema: EnumSchema<DurationS> = s.enumOf<DurationS>(DurationS);
