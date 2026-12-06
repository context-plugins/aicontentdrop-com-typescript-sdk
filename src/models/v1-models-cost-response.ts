import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { typeSchema, type Type } from "./type.js";

export type V1ModelsCostResponse = {
  modelId: string;
  name?: string;
  creditsEach: number;
  quantity?: number;
  creditsTotal: number;
  type?: Type;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ModelsCostResponseSchema: Schema<V1ModelsCostResponse> = s.object<V1ModelsCostResponse>(
  {
    modelId: s.string(),
    name: s.optional(s.string()),
    creditsEach: s.float64(),
    quantity: s.optional(s.int()),
    creditsTotal: s.float64(),
    type: s.optional(s.lazy(() => typeSchema)),
    _keysMap: {
      modelId: "model_id",
      creditsEach: "credits_each",
      creditsTotal: "credits_total",
    },
  },
  { additionalProperties: s.json() },
);
