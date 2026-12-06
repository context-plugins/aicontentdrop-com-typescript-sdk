import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { operationSchema, type Operation } from "./operation.js";

export type V1BatchRequest = {
  /** The operations to run, in order. */
  operations: Operation[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1BatchRequestProperties: s.Shape<V1BatchRequest> = {
  operations: s.array(s.lazy(() => operationSchema)),
};

export const v1BatchRequestInternalSchema: Schema<V1BatchRequest> = s.object<V1BatchRequest>(
  v1BatchRequestProperties,
  { additionalProperties: s.json() },
);

export const v1BatchRequestSchema: Schema<V1BatchRequest> = s.lazySchema(() =>
  s.object<V1BatchRequest>(
    {
      ...v1BatchRequestProperties,
      operations: s.array(s.lazy(() => operationSchema)).check(s.minLength(1), s.maxLength(20)),
    },
    { additionalProperties: s.json() },
  ),
);
