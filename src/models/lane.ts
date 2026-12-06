import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which recipe to follow. GET /v1/engine/lanes says which ones are open for this account; a closed
 * one is refused with its reason.
 */
export const Lane = {
  Cinematic: "cinematic",
  Ugc: "ugc",
  Marketing: "marketing",
  Drama: "drama",
  Recreate: "recreate",
} as const;
export type Lane = (typeof Lane)[keyof typeof Lane] | (string & {});

export const laneSchema: EnumSchema<Lane> = s.enumOf<Lane>(Lane);
