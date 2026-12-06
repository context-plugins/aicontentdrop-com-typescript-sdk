import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { actorSchema, type Actor } from "./actor.js";

export type NextStep = {
  actor?: Actor;
  action?: string;
  why?: string;
  fallbackUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const nextStepProperties: s.Shape<NextStep> = {
  actor: s.optional(s.lazy(() => actorSchema)),
  action: s.optional(s.string()),
  why: s.optional(s.string()),
  fallbackUrl: s.optional(s.string()),
  _keysMap: {
    fallbackUrl: "fallback_url",
  },
};

export const nextStepInternalSchema: Schema<NextStep> = s.object<NextStep>(nextStepProperties, {
  additionalProperties: s.json(),
});

export const nextStepSchema: Schema<NextStep> = s.lazySchema(() =>
  s.object<NextStep>(
    {
      ...nextStepProperties,
      fallbackUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
