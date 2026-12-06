import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { freeCreditsSchema, type FreeCredits } from "./free-credits.js";
import { nextStepInternalSchema, nextStepSchema, type NextStep } from "./next-step.js";

/**
 * 202 from POST /v1/auth/register. The account is NOT usable yet — a human must click the emailed
 * link. Relay `message_for_human` to your user rather than reporting success.
 */
export type SignupInitiated = {
  /** @default "human_action_required" */
  status?: "human_action_required";
  email: string;
  /** Written to be repeated verbatim to the person you are acting for. */
  messageForHuman: string;
  nextStep: NextStep;
  freeCredits: FreeCredits;
  /** Surfaces usable immediately, so a blocked journey continues instead of stopping. */
  availableWithoutAnAccount?: Record<string, string>;
  afterVerification?: Record<string, string>;
  documentation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const signupInitiatedProperties: s.Shape<SignupInitiated> = {
  status: s.defaulted(s.literal("human_action_required"), "human_action_required"),
  email: s.string(),
  messageForHuman: s.string(),
  nextStep: nextStepInternalSchema,
  freeCredits: freeCreditsSchema,
  availableWithoutAnAccount: s.optional(s.record(s.string(), s.string())),
  afterVerification: s.optional(s.record(s.string(), s.string())),
  documentation: s.optional(s.string()),
  _keysMap: {
    messageForHuman: "message_for_human",
    nextStep: "next_step",
    freeCredits: "free_credits",
    availableWithoutAnAccount: "available_without_an_account",
    afterVerification: "after_verification",
  },
};

export const signupInitiatedInternalSchema: Schema<SignupInitiated> = s.object<SignupInitiated>(
  signupInitiatedProperties,
  { additionalProperties: s.json() },
);

export const signupInitiatedSchema: Schema<SignupInitiated> = s.lazySchema(() =>
  s.object<SignupInitiated>(
    {
      ...signupInitiatedProperties,
      email: s.string().check(s.email()),
      nextStep: nextStepSchema,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
