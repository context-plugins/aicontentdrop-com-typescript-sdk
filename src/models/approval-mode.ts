import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `confirm_each`: the drop stops for a decision before every step that would charge credits.
 * `autonomous`: its owner set it to start priced steps that fit `budgetCredits` without asking each
 * time.
 */
export const ApprovalMode = {
  ConfirmEach: "confirm_each",
  Autonomous: "autonomous",
} as const;
export type ApprovalMode = (typeof ApprovalMode)[keyof typeof ApprovalMode] | (string & {});

export const approvalModeSchema: EnumSchema<ApprovalMode> = s.enumOf<ApprovalMode>(ApprovalMode);
