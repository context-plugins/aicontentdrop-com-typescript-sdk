import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resultSchema, type Result } from "./result.js";

export type V1BatchResponse = {
  /** Operations received. */
  count?: number;
  /** Operations that returned 200. */
  succeeded?: number;
  results?: Result[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1BatchResponseSchema: Schema<V1BatchResponse> = s.object<V1BatchResponse>(
  {
    count: s.optional(s.int()),
    succeeded: s.optional(s.int()),
    results: s.optional(s.array(s.lazy(() => resultSchema))),
  },
  { additionalProperties: s.json() },
);
