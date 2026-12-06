import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** What a page read learned about the product. */
export type Brand = {
  name?: string;
  valueProps?: string[];
  cta?: string;
  tone?: string;
  productImages?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const brandProperties: s.Shape<Brand> = {
  name: s.optional(s.string()),
  valueProps: s.optional(s.array(s.string())),
  cta: s.optional(s.string()),
  tone: s.optional(s.string()),
  productImages: s.optional(s.int()),
  _keysMap: {
    valueProps: "value_props",
    productImages: "product_images",
  },
};

export const brandInternalSchema: Schema<Brand> = s.object<Brand>(brandProperties, {
  additionalProperties: s.json(),
});

export const brandSchema: Schema<Brand> = s.lazySchema(() =>
  s.object<Brand>(
    {
      ...brandProperties,
      productImages: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
