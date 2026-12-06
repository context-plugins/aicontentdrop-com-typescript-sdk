import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Present only when the drop's own credit limit approved this price, not a person. */
export const ApprovedBy = {
  RunLimit: "run_limit",
} as const;
export type ApprovedBy = (typeof ApprovedBy)[keyof typeof ApprovedBy] | (string & {});

export const approvedBySchema: EnumSchema<ApprovedBy> = s.enumOf<ApprovedBy>(ApprovedBy);
