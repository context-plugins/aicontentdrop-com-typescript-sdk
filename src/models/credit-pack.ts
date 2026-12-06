import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CreditPack = {
  id: string;
  credits: number;
  priceUsd: number;
  usdPerCredit?: number;
  oneTime?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const creditPackSchema: Schema<CreditPack> = s.object<CreditPack>(
  {
    id: s.string(),
    credits: s.int(),
    priceUsd: s.float64(),
    usdPerCredit: s.optional(s.float64()),
    oneTime: s.optional(s.boolean()),
    _keysMap: {
      priceUsd: "price_usd",
      usdPerCredit: "usd_per_credit",
      oneTime: "one_time",
    },
  },
  { additionalProperties: s.json() },
);
