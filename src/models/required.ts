import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only on `PLAN_REQUIRED`: the lowest plan that may start drops. */
export const Required = {
  Professional: "professional",
} as const;
export type Required = (typeof Required)[keyof typeof Required] | (string & {});

export const requiredSchema: EnumSchema<Required> = s.enumOf<Required>(Required);
