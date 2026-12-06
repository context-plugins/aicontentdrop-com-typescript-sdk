import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { Decision, decisionSchema } from "./decision.js";

export type V1EngineRunsApproveRequest = {
  /** The step waiting on a decision. */
  taskId: string;
  /**
   * The priced quote for that exact step. Refused if it is not the one on the step or its price has
   * lapsed.
   */
  quoteId: string;
  /** @default Decision.Approve */
  decision?: Decision;
  /** Optional. When given it must be the drop's current revision. */
  revision?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsApproveRequestProperties: s.Shape<V1EngineRunsApproveRequest> = {
  taskId: s.string(),
  quoteId: s.string(),
  decision: s.defaulted(decisionSchema, Decision.Approve),
  revision: s.optional(s.int()),
  _keysMap: {
    taskId: "task_id",
    quoteId: "quote_id",
  },
};

export const v1EngineRunsApproveRequestInternalSchema: Schema<V1EngineRunsApproveRequest> =
  s.object<V1EngineRunsApproveRequest>(v1EngineRunsApproveRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsApproveRequestSchema: Schema<V1EngineRunsApproveRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsApproveRequest>(
    {
      ...v1EngineRunsApproveRequestProperties,
      revision: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
