import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Actor = {
  Human: "human",
} as const;
export type Actor = (typeof Actor)[keyof typeof Actor] | (string & {});

export const actorSchema: EnumSchema<Actor> = s.enumOf<Actor>(Actor);
