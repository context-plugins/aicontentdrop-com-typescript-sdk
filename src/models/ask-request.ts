import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AskRequest = {
  /** The question, in natural language */
  query: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const askRequestProperties: s.Shape<AskRequest> = {
  query: s.string(),
};

export const askRequestInternalSchema: Schema<AskRequest> = s.object<AskRequest>(askRequestProperties, {
  additionalProperties: s.json(),
});

export const askRequestSchema: Schema<AskRequest> = s.lazySchema(() =>
  s.object<AskRequest>(
    {
      ...askRequestProperties,
      query: s.string().check(s.maxLength(500)),
    },
    { additionalProperties: s.json() },
  ),
);
