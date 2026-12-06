import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalModeV1EngineRunsRequestSchema,
  type ApprovalModeV1EngineRunsRequest,
} from "./approval-mode-v1-engine-runs-request.js";

export type V1EngineRunsRequest = {
  /** What this drop is for, e.g. a launch week of short videos for a desk lamp. */
  goal: string;
  /** Optional short name. Defaults to the first words of the goal. */
  title?: string;
  /**
   * `confirm_each`, the default and the mode this document describes: the drop stops for a decision
   * before every step that charges credits. Omit it.
   */
  approvalMode?: ApprovalModeV1EngineRunsRequest;
  /**
   * Credit ceiling for this drop; a step that would pass it stops instead, and approving cannot
   * lift it.
   */
  budgetCredits?: number | null;
  /**
   * Optional: one of your boards for the drop to work on. What the drop lays out goes on that
   * board. A board that is not yours, or does not exist, is refused with 404 CANVAS_NOT_FOUND
   * before any drop is opened.
   */
  canvasId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsRequestProperties: s.Shape<V1EngineRunsRequest> = {
  goal: s.string(),
  title: s.optional(s.string()),
  approvalMode: s.optional(s.lazy(() => approvalModeV1EngineRunsRequestSchema)),
  budgetCredits: s.optionalNullable(s.int()),
  canvasId: s.optional(s.string()),
  _keysMap: {
    approvalMode: "approval_mode",
    budgetCredits: "budget_credits",
    canvasId: "canvas_id",
  },
};

export const v1EngineRunsRequestInternalSchema: Schema<V1EngineRunsRequest> = s.object<V1EngineRunsRequest>(
  v1EngineRunsRequestProperties,
  { additionalProperties: s.json() },
);

export const v1EngineRunsRequestSchema: Schema<V1EngineRunsRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsRequest>(
    {
      ...v1EngineRunsRequestProperties,
      goal: s.string().check(s.minLength(1), s.maxLength(4000)),
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
      budgetCredits: s.optionalNullable(s.int().check(s.gte(0), s.lte(100000))),
      canvasId: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
    },
    { additionalProperties: s.json() },
  ),
);
