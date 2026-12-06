import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PlansWithId = {
  id: string;
  name: string;
  priceUsdPerMonth: number;
  /**
   * Monthly rate when billed annually, not a yearly total. Null when the plan has no annual option.
   */
  priceUsdPerMonthBilledAnnually?: number | null;
  creditsPerMonth: number;
  maxQuality?: string;
  popular?: boolean;
  features?: string[];
  checkoutUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const plansWithIdProperties: s.Shape<PlansWithId> = {
  id: s.string(),
  name: s.string(),
  priceUsdPerMonth: s.float64(),
  priceUsdPerMonthBilledAnnually: s.optionalNullable(s.float64()),
  creditsPerMonth: s.int(),
  maxQuality: s.optional(s.string()),
  popular: s.optional(s.boolean()),
  features: s.optional(s.array(s.string())),
  checkoutUrl: s.optional(s.string()),
  _keysMap: {
    priceUsdPerMonth: "price_usd_per_month",
    priceUsdPerMonthBilledAnnually: "price_usd_per_month_billed_annually",
    creditsPerMonth: "credits_per_month",
    maxQuality: "max_quality",
    checkoutUrl: "checkout_url",
  },
};

export const plansWithIdInternalSchema: Schema<PlansWithId> = s.object<PlansWithId>(plansWithIdProperties, {
  additionalProperties: s.json(),
});

export const plansWithIdSchema: Schema<PlansWithId> = s.lazySchema(() =>
  s.object<PlansWithId>(
    {
      ...plansWithIdProperties,
      checkoutUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
