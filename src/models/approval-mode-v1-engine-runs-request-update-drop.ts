import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `confirm_each`, the mode this document describes: the drop stops for a decision before every step
 * that charges credits.
 */
export const ApprovalModeV1EngineRunsRequestUpdateDrop = {
  ConfirmEach: "confirm_each",
} as const;
export type ApprovalModeV1EngineRunsRequestUpdateDrop =
  | (typeof ApprovalModeV1EngineRunsRequestUpdateDrop)[keyof typeof ApprovalModeV1EngineRunsRequestUpdateDrop]
  | (string & {});

export const approvalModeV1EngineRunsRequestUpdateDropSchema: EnumSchema<ApprovalModeV1EngineRunsRequestUpdateDrop> =
  s.enumOf<ApprovalModeV1EngineRunsRequestUpdateDrop>(ApprovalModeV1EngineRunsRequestUpdateDrop);
