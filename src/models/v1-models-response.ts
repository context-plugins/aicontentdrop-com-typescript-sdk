import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSchema, type Model } from "./model.js";
import { typeSchema, type Type } from "./type.js";

export type V1ModelsResponse = {
  type: Type;
  count: number;
  note?: string;
  models: Model[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ModelsResponseSchema: Schema<V1ModelsResponse> = s.object<V1ModelsResponse>(
  {
    type: typeSchema,
    count: s.int(),
    note: s.optional(s.string()),
    models: s.array(s.lazy(() => modelSchema)),
  },
  { additionalProperties: s.json() },
);
