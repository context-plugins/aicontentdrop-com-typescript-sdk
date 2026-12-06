import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Item = {
  modelId: string;
  /** @default 1 */
  quantity?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const itemProperties: s.Shape<Item> = {
  modelId: s.string(),
  quantity: s.defaulted(s.int(), 1),
  _keysMap: {
    modelId: "model_id",
  },
};

export const itemInternalSchema: Schema<Item> = s.object<Item>(itemProperties, {
  additionalProperties: s.json(),
});

export const itemSchema: Schema<Item> = s.lazySchema(() =>
  s.object<Item>(
    {
      ...itemProperties,
      quantity: s.defaulted(s.int().check(s.gte(1)), 1),
    },
    { additionalProperties: s.json() },
  ),
);
