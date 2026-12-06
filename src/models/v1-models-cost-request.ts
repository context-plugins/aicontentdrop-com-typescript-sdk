import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { itemInternalSchema, itemSchema, type Item } from "./item.js";

export type V1ModelsCostRequest = {
  items: Item[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1ModelsCostRequestProperties: s.Shape<V1ModelsCostRequest> = {
  items: s.array(s.lazy(() => itemInternalSchema)),
};

export const v1ModelsCostRequestInternalSchema: Schema<V1ModelsCostRequest> = s.object<V1ModelsCostRequest>(
  v1ModelsCostRequestProperties,
  { additionalProperties: s.json() },
);

export const v1ModelsCostRequestSchema: Schema<V1ModelsCostRequest> = s.lazySchema(() =>
  s.object<V1ModelsCostRequest>(
    {
      ...v1ModelsCostRequestProperties,
      items: s.array(s.lazy(() => itemSchema)).check(s.minLength(1), s.maxLength(50)),
    },
    { additionalProperties: s.json() },
  ),
);
