import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithCodeInternalSchema, errorWithCodeSchema, type ErrorWithCode } from "./error-with-code.js";

/**
 * Every failure on the agent-facing surfaces (/v1, /graphql, /ask, /agent, /mcp) uses this
 * envelope, on every status code. An HTML error page from these paths is a bug.
 */
export type ErrorError = {
  error: ErrorWithCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorErrorProperties: s.Shape<ErrorError> = {
  error: errorWithCodeInternalSchema,
};

export const errorErrorInternalSchema: Schema<ErrorError> = s.object<ErrorError>(errorErrorProperties, {
  additionalProperties: s.json(),
});

export const errorErrorSchema: Schema<ErrorError> = s.lazySchema(() =>
  s.object<ErrorError>(
    {
      ...errorErrorProperties,
      error: errorWithCodeSchema,
    },
    { additionalProperties: s.json() },
  ),
);
