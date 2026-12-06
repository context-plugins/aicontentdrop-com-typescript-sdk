import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type FreeTier = {
  available: boolean;
  credits: number;
  priceUsd?: number;
  cardRequired?: boolean;
  /**
   * Granted once, on email confirmation, and stamped so it cannot be replayed.
   *
   * @default "one_time"
   */
  allocation?: "one_time";
  renews?: boolean;
  emailConfirmationRequired?: boolean;
  signupUrl?: string;
  /**
   * POST here with the human's address to have a magic link sent; an agent cannot complete signup
   * alone.
   */
  agentSignup?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const freeTierProperties: s.Shape<FreeTier> = {
  available: s.boolean(),
  credits: s.int(),
  priceUsd: s.optional(s.float64()),
  cardRequired: s.optional(s.boolean()),
  allocation: s.defaulted(s.literal("one_time"), "one_time"),
  renews: s.optional(s.boolean()),
  emailConfirmationRequired: s.optional(s.boolean()),
  signupUrl: s.optional(s.string()),
  agentSignup: s.optional(s.string()),
  _keysMap: {
    priceUsd: "price_usd",
    cardRequired: "card_required",
    emailConfirmationRequired: "email_confirmation_required",
    signupUrl: "signup_url",
    agentSignup: "agent_signup",
  },
};

export const freeTierInternalSchema: Schema<FreeTier> = s.object<FreeTier>(freeTierProperties, {
  additionalProperties: s.json(),
});

export const freeTierSchema: Schema<FreeTier> = s.lazySchema(() =>
  s.object<FreeTier>(
    {
      ...freeTierProperties,
      signupUrl: s.optional(s.string().check(s.url())),
      agentSignup: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
