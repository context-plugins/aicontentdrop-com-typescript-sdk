import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * The decision a drop is waiting on. Pass `task_id` and `quote_id` back exactly as given to POST
 * /v1/engine/runs/{id}/approve. The quote fixes the credit ceiling for that one step and lapses at
 * `expires_at`; once it lapses the engine prices the step again by itself, and `quote_id` is null
 * until the new price lands.
 */
export type DropPendingApproval = {
  taskId: string;
  /**
   * The signed quote for that exact step. Null while a price that ran out is being refreshed: read
   * the drop again in about a minute for the new one.
   */
  quoteId: string | null;
  /** The credit ceiling this decision fixes; null while the price is being refreshed. */
  credits: number | null;
  /** What the step makes, in plain words. */
  what: string;
  /** When this price lapses. */
  expiresAt: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropPendingApprovalSchema: Schema<DropPendingApproval> = s.object<DropPendingApproval>(
  {
    taskId: s.string(),
    quoteId: s.nullable(s.string()),
    credits: s.nullable(s.float64()),
    what: s.string(),
    expiresAt: s.nullable(s.dateTime()),
    _keysMap: {
      taskId: "task_id",
      quoteId: "quote_id",
      expiresAt: "expires_at",
    },
  },
  { additionalProperties: s.json() },
);
