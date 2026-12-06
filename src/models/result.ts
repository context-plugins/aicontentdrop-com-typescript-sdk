import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorResultSchema, type ErrorResult } from "./error-result.js";

export type Result = {
  id?: string;
  /** HTTP status this operation would have returned on its own. */
  status?: number;
  /** The operation result, or null when it failed. */
  body?: Record<string, unknown> | null;
  error?: ErrorResult | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resultSchema: Schema<Result> = s.object<Result>(
  {
    id: s.optional(s.string()),
    status: s.optional(s.int()),
    body: s.optionalNullable(s.record(s.string(), s.unknown())),
    error: s.optionalNullable(s.lazy(() => errorResultSchema)),
  },
  { additionalProperties: s.json() },
);
