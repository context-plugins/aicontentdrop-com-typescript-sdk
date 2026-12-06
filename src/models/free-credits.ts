import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeCredits = {
  amount?: number;
  grantedWhen?: string;
  /** Always false here. Credits are released on email confirmation. */
  grantedNow?: boolean;
  cardRequired?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const freeCreditsSchema: Schema<FreeCredits> = s.object<FreeCredits>(
  {
    amount: s.optional(s.int()),
    grantedWhen: s.optional(s.string()),
    grantedNow: s.optional(s.boolean()),
    cardRequired: s.optional(s.boolean()),
    _keysMap: {
      grantedWhen: "granted_when",
      grantedNow: "granted_now",
      cardRequired: "card_required",
    },
  },
  { additionalProperties: s.json() },
);
