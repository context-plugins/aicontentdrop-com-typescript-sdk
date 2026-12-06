import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { errorItemSchema, type ErrorItem } from "./error-item.js";

export type ItemV1ModelsCostResponse = {
  index?: number;
  modelId?: string;
  name?: string;
  creditsEach?: number;
  quantity?: number;
  creditsTotal?: number | null;
  type?: string;
  error?: ErrorItem | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const itemV1ModelsCostResponseSchema: Schema<ItemV1ModelsCostResponse> =
  s.object<ItemV1ModelsCostResponse>(
    {
      index: s.optional(s.int()),
      modelId: s.optional(s.string()),
      name: s.optional(s.string()),
      creditsEach: s.optional(s.float64()),
      quantity: s.optional(s.int()),
      creditsTotal: s.optionalNullable(s.float64()),
      type: s.optional(s.string()),
      error: s.optionalNullable(s.lazy(() => errorItemSchema)),
      _keysMap: {
        modelId: "model_id",
        creditsEach: "credits_each",
        creditsTotal: "credits_total",
      },
    },
    { additionalProperties: s.json() },
  );
