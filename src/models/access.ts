import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Access = {
  /** Whether this account may start drops. */
  allowed: boolean;
  /** Why not, in one sentence. Present only when `allowed` is false. */
  reason?: string;
  /** The lowest plan that may start drops. @default "professional" */
  required?: "professional";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const accessSchema: Schema<Access> = s.object<Access>(
  {
    allowed: s.boolean(),
    reason: s.optional(s.string()),
    required: s.defaulted(s.literal("professional"), "professional"),
  },
  { additionalProperties: s.json() },
);
