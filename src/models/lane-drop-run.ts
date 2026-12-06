import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which recipe this drop follows. Null while the lane is still a question. */
export const LaneDropRun = {
  Cinematic: "cinematic",
  Ugc: "ugc",
  Marketing: "marketing",
  Drama: "drama",
  Recreate: "recreate",
} as const;
export type LaneDropRun = (typeof LaneDropRun)[keyof typeof LaneDropRun] | (string & {});

export const laneDropRunSchema: EnumSchema<LaneDropRun> = s.enumOf<LaneDropRun>(LaneDropRun);
