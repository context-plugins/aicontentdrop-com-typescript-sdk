import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Goal = {
  Viral: "viral",
  Sales: "sales",
  Social: "social",
} as const;
export type Goal = (typeof Goal)[keyof typeof Goal] | (string & {});

export const goalSchema: EnumSchema<Goal> = s.enumOf<Goal>(Goal);
