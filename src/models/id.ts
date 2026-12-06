import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Id = {
  Cinematic: "cinematic",
  Ugc: "ugc",
  Marketing: "marketing",
  Drama: "drama",
  Recreate: "recreate",
} as const;
export type Id = (typeof Id)[keyof typeof Id] | (string & {});

export const idSchema: EnumSchema<Id> = s.enumOf<Id>(Id);
