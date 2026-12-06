import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Another model to try, named by its product label. When `retry_task_id` is set, approving that
 * step is taking the offer; otherwise the piece's `actions` list carries the matching action.
 */
export type Offer = {
  /** The words on the offer, e.g. "Try the other model". */
  label: string;
  /** The other model's product name. */
  modelLabel?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const offerProperties: s.Shape<Offer> = {
  label: s.string(),
  modelLabel: s.optional(s.string()),
  _keysMap: {
    modelLabel: "model_label",
  },
};

export const offerInternalSchema: Schema<Offer> = s.object<Offer>(offerProperties, {
  additionalProperties: s.json(),
});

export const offerSchema: Schema<Offer> = s.lazySchema(() =>
  s.object<Offer>(
    {
      ...offerProperties,
      label: s.string().check(s.maxLength(60)),
    },
    { additionalProperties: s.json() },
  ),
);
