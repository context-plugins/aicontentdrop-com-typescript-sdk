import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { approvedBySchema, type ApprovedBy } from "./approved-by.js";
import { refusalSchema, type Refusal } from "./refusal.js";

/**
 * A priced step, signed by this server. `credits` is the ceiling; nothing is charged unless the
 * step succeeds.
 */
export type DropQuote = {
  id: string;
  createdAt?: Date;
  credits: number;
  /** When the price lapses. On a kept price (`kept`), when it stops being kept. */
  expiresAt: Date;
  /** What this quote buys, in words. */
  for: string;
  approved?: boolean;
  approvedAt?: Date;
  /** Present only when the drop's own credit limit approved this price, not a person. */
  approvedBy?: ApprovedBy;
  /** The credit limit that approved it, beside `approved_by`. */
  approvedLimit?: number;
  declined?: boolean;
  /**
   * A refusal approving cannot lift: `over_budget` (the step would pass the drop's credit limit;
   * raise it with PATCH budget_credits) or `no_limit` (the drop goes ahead on its own with no limit
   * set).
   */
  refusal?: Refusal;
  /**
   * Only on GET /v1/engine/runs/{id}: a step that made a try on this price keeps it, so it stays
   * answerable until `expires_at`.
   */
  kept?: boolean;
  /**
   * Only on GET /v1/engine/runs/{id}: a kept price whose life is over; its step will not run again.
   */
  keptLapsed?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropQuoteSchema: Schema<DropQuote> = s.object<DropQuote>(
  {
    id: s.string(),
    createdAt: s.optional(s.dateTime()),
    credits: s.float64(),
    expiresAt: s.dateTime(),
    for: s.string(),
    approved: s.optional(s.boolean()),
    approvedAt: s.optional(s.dateTime()),
    approvedBy: s.optional(s.lazy(() => approvedBySchema)),
    approvedLimit: s.optional(s.float64()),
    declined: s.optional(s.boolean()),
    refusal: s.optional(s.lazy(() => refusalSchema)),
    kept: s.optional(s.boolean()),
    keptLapsed: s.optional(s.boolean()),
    _keysMap: {
      createdAt: "created_at",
      expiresAt: "expires_at",
      approvedAt: "approved_at",
      approvedBy: "approved_by",
      approvedLimit: "approved_limit",
      keptLapsed: "kept_lapsed",
    },
  },
  { additionalProperties: s.json() },
);
