import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Sets the mode when this call starts a new drop; ignored on an existing one. `confirm_each`, the
 * mode this document describes, stops for a decision before every step that charges credits; omit
 * it to get it.
 */
export const ApprovalModeV1EngineChatRequest = {
  ConfirmEach: "confirm_each",
} as const;
export type ApprovalModeV1EngineChatRequest =
  | (typeof ApprovalModeV1EngineChatRequest)[keyof typeof ApprovalModeV1EngineChatRequest]
  | (string & {});

export const approvalModeV1EngineChatRequestSchema: EnumSchema<ApprovalModeV1EngineChatRequest> =
  s.enumOf<ApprovalModeV1EngineChatRequest>(ApprovalModeV1EngineChatRequest);
