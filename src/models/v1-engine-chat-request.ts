import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalModeV1EngineChatRequestSchema,
  type ApprovalModeV1EngineChatRequest,
} from "./approval-mode-v1-engine-chat-request.js";
import { dropBriefInternalSchema, dropBriefSchema, type DropBrief } from "./drop-brief.js";
import { modeSchema, type Mode } from "./mode.js";
import {
  sourceV1EngineChatRequestSchema,
  type SourceV1EngineChatRequest,
} from "./source-v1-engine-chat-request.js";
import { thinkingModeSchema, type ThinkingMode } from "./thinking-mode.js";

export type V1EngineChatRequest = {
  /** The drop to continue. Omit to start a new one from this message. */
  runId?: string;
  /** What you want next, in words. */
  message: string;
  /** How much effort to spend planning the turn. Depth only — it changes no capability. */
  thinkingMode?: ThinkingMode;
  /**
   * Sets the mode when this call starts a new drop; ignored on an existing one. `confirm_each`, the
   * mode this document describes, stops for a decision before every step that charges credits; omit
   * it to get it.
   */
  approvalMode?: ApprovalModeV1EngineChatRequest;
  /**
   * Sets the credit ceiling when this call starts a new drop. A step that would pass it stops, and
   * approving cannot lift it.
   */
  budgetCredits?: number;
  /** Public https URLs of images or clips to work from, at most 8. */
  attachments?: string[];
  /**
   * What is being made, for what, how long, on which recipe. Every field is optional: a brief is
   * filled in as it is settled. `reference_class` and `reference_facts` are settings, not
   * questions: send the `facts` POST /v1/engine/analyze answered to skip the drop's own reading
   * step, which otherwise copies that reading, or waits for it while a long clip is still being
   * read; send a class to choose it yourself.
   */
  brief?: DropBrief;
  /** Recorded when the drop is created and never read from the wire again. */
  mode?: Mode;
  /** Which surface opened the drop. Provenance only; nothing branches on it. */
  source?: SourceV1EngineChatRequest;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineChatRequestProperties: s.Shape<V1EngineChatRequest> = {
  runId: s.optional(s.string()),
  message: s.string(),
  thinkingMode: s.optional(s.lazy(() => thinkingModeSchema)),
  approvalMode: s.optional(s.lazy(() => approvalModeV1EngineChatRequestSchema)),
  budgetCredits: s.optional(s.int()),
  attachments: s.optional(s.array(s.string())),
  brief: s.optional(s.lazy(() => dropBriefInternalSchema)),
  mode: s.optional(s.lazy(() => modeSchema)),
  source: s.optional(s.lazy(() => sourceV1EngineChatRequestSchema)),
  _keysMap: {
    runId: "run_id",
    thinkingMode: "thinking_mode",
    approvalMode: "approval_mode",
    budgetCredits: "budget_credits",
  },
};

export const v1EngineChatRequestInternalSchema: Schema<V1EngineChatRequest> = s.object<V1EngineChatRequest>(
  v1EngineChatRequestProperties,
  { additionalProperties: s.json() },
);

export const v1EngineChatRequestSchema: Schema<V1EngineChatRequest> = s.lazySchema(() =>
  s.object<V1EngineChatRequest>(
    {
      ...v1EngineChatRequestProperties,
      message: s.string().check(s.minLength(1), s.maxLength(8000)),
      budgetCredits: s.optional(s.int().check(s.gte(0), s.lte(100000))),
      attachments: s.optional(s.array(s.string().check(s.url())).check(s.maxLength(8))),
      brief: s.optional(s.lazy(() => dropBriefSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
