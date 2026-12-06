import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  itemV1ModelsCostResponseSchema,
  type ItemV1ModelsCostResponse,
} from "./item-v1-models-cost-response.js";

export type V1ModelsCostResponseEstimateCostBatch = {
  count: number;
  /** Sum across every item that resolved */
  creditsTotal: number;
  items: ItemV1ModelsCostResponse[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const v1ModelsCostResponseEstimateCostBatchSchema: Schema<V1ModelsCostResponseEstimateCostBatch> =
  s.object<V1ModelsCostResponseEstimateCostBatch>(
    {
      count: s.int(),
      creditsTotal: s.float64(),
      items: s.array(s.lazy(() => itemV1ModelsCostResponseSchema)),
      _keysMap: {
        creditsTotal: "credits_total",
      },
    },
    { additionalProperties: s.json() },
  );
