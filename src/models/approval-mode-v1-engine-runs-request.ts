import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `confirm_each`, the default and the mode this document describes: the drop stops for a decision
 * before every step that charges credits. Omit it.
 */
export const ApprovalModeV1EngineRunsRequest = {
  ConfirmEach: "confirm_each",
} as const;
export type ApprovalModeV1EngineRunsRequest =
  | (typeof ApprovalModeV1EngineRunsRequest)[keyof typeof ApprovalModeV1EngineRunsRequest]
  | (string & {});

export const approvalModeV1EngineRunsRequestSchema: EnumSchema<ApprovalModeV1EngineRunsRequest> =
  s.enumOf<ApprovalModeV1EngineRunsRequest>(ApprovalModeV1EngineRunsRequest);
