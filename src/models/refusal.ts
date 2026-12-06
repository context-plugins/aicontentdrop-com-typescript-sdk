import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * A refusal approving cannot lift: `over_budget` (the step would pass the drop's credit limit;
 * raise it with PATCH budget_credits) or `no_limit` (the drop goes ahead on its own with no limit
 * set).
 */
export const Refusal = {
  OverBudget: "over_budget",
  NoLimit: "no_limit",
} as const;
export type Refusal = (typeof Refusal)[keyof typeof Refusal] | (string & {});

export const refusalSchema: EnumSchema<Refusal> = s.enumOf<Refusal>(Refusal);
