import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  approvalModeV1EngineRunsRequestUpdateDropSchema,
  type ApprovalModeV1EngineRunsRequestUpdateDrop,
} from "./approval-mode-v1-engine-runs-request-update-drop.js";

export type V1EngineRunsRequestUpdateDrop = {
  /** The revision this write expects. A stale one is answered 409 REVISION_CONFLICT. */
  revision: number;
  title?: string;
  /**
   * `confirm_each`, the mode this document describes: the drop stops for a decision before every
   * step that charges credits.
   */
  approvalMode?: ApprovalModeV1EngineRunsRequestUpdateDrop;
  /** Null removes the ceiling. */
  budgetCredits?: number | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsRequestUpdateDropProperties: s.Shape<V1EngineRunsRequestUpdateDrop> = {
  revision: s.int(),
  title: s.optional(s.string()),
  approvalMode: s.optional(s.lazy(() => approvalModeV1EngineRunsRequestUpdateDropSchema)),
  budgetCredits: s.optionalNullable(s.int()),
  _keysMap: {
    approvalMode: "approval_mode",
    budgetCredits: "budget_credits",
  },
};

export const v1EngineRunsRequestUpdateDropInternalSchema: Schema<V1EngineRunsRequestUpdateDrop> =
  s.object<V1EngineRunsRequestUpdateDrop>(v1EngineRunsRequestUpdateDropProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsRequestUpdateDropSchema: Schema<V1EngineRunsRequestUpdateDrop> = s.lazySchema(() =>
  s.object<V1EngineRunsRequestUpdateDrop>(
    {
      ...v1EngineRunsRequestUpdateDropProperties,
      revision: s.int().check(s.gte(0)),
      title: s.optional(s.string().check(s.minLength(1), s.maxLength(200))),
      budgetCredits: s.optionalNullable(s.int().check(s.gte(0), s.lte(100000))),
    },
    { additionalProperties: s.json() },
  ),
);
