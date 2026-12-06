import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type ErrorWithCode = {
  /** Stable machine-readable code. Branch on this, never on the message text. */
  code: Code;
  /** Human-readable explanation that names the failing field or resource, and what to do next. */
  message: string;
  /**
   * Present on 429. Mirrors the Retry-After header. Wait this long before retrying; retrying sooner
   * extends the window.
   */
  retryAfterSeconds?: number;
  /** URL explaining this class of error. */
  documentation?: string;
  /** Present on validation failures: the request field at fault. */
  field?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorWithCodeProperties: s.Shape<ErrorWithCode> = {
  code: codeSchema,
  message: s.string(),
  retryAfterSeconds: s.optional(s.int()),
  documentation: s.optional(s.string()),
  field: s.optional(s.string()),
  _keysMap: {
    retryAfterSeconds: "retry_after_seconds",
  },
};

export const errorWithCodeInternalSchema: Schema<ErrorWithCode> = s.object<ErrorWithCode>(
  errorWithCodeProperties,
  { additionalProperties: s.json() },
);

export const errorWithCodeSchema: Schema<ErrorWithCode> = s.lazySchema(() =>
  s.object<ErrorWithCode>(
    {
      ...errorWithCodeProperties,
      retryAfterSeconds: s.optional(s.int().check(s.gte(1))),
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
