import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorWithCodeInternalSchema, errorWithCodeSchema, type ErrorWithCode } from "./error-with-code.js";

/**
 * Every failure on the agent-facing surfaces (/v1, /graphql, /ask, /agent, /mcp) uses this
 * envelope, on every status code. An HTML error page from these paths is a bug.
 */
export type Error = {
  error: ErrorWithCode;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const errorProperties: s.Shape<Error> = {
  error: errorWithCodeInternalSchema,
};

export const errorInternalSchema: Schema<Error> = s.object<Error>(errorProperties, {
  additionalProperties: s.json(),
});

export const errorSchema: Schema<Error> = s.lazySchema(() =>
  s.object<Error>(
    {
      ...errorProperties,
      error: errorWithCodeSchema,
    },
    { additionalProperties: s.json() },
  ),
);
