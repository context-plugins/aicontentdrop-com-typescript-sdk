import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { creditPackSchema, type CreditPack } from "./credit-pack.js";
import { freeTierInternalSchema, freeTierSchema, type FreeTier } from "./free-tier.js";
import { plansWithIdInternalSchema, plansWithIdSchema, type PlansWithId } from "./plans-with-id.js";

export type Plans = {
  /** @default "list" */
  object?: "list";
  /** @default "usd" */
  currency?: "usd";
  /**
   * Post-deduct: credits are charged only when a generation succeeds, so there is no refund path.
   */
  billingModel?: string;
  freeTier: FreeTier;
  plans: PlansWithId[];
  /** One-time top-ups. Credits from a pack do not expire with the billing period. */
  creditPacks: CreditPack[];
  perModelCosts?: string;
  documentation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const plansProperties: s.Shape<Plans> = {
  object: s.defaulted(s.literal("list"), "list"),
  currency: s.defaulted(s.literal("usd"), "usd"),
  billingModel: s.optional(s.string()),
  freeTier: freeTierInternalSchema,
  plans: s.array(s.lazy(() => plansWithIdInternalSchema)),
  creditPacks: s.array(s.lazy(() => creditPackSchema)),
  perModelCosts: s.optional(s.string()),
  documentation: s.optional(s.string()),
  _keysMap: {
    billingModel: "billing_model",
    freeTier: "free_tier",
    creditPacks: "credit_packs",
    perModelCosts: "per_model_costs",
  },
};

export const plansInternalSchema: Schema<Plans> = s.object<Plans>(plansProperties, {
  additionalProperties: s.json(),
});

export const plansSchema: Schema<Plans> = s.lazySchema(() =>
  s.object<Plans>(
    {
      ...plansProperties,
      freeTier: freeTierSchema,
      plans: s.array(s.lazy(() => plansWithIdSchema)),
      perModelCosts: s.optional(s.string().check(s.url())),
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
