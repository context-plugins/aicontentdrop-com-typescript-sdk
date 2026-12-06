import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { referenceClassSchema, type ReferenceClass } from "./reference-class.js";

export type V1EngineRunsReferenceClassRequest = {
  /** Optional. When given it must be the drop's current revision. */
  revision?: number;
  /**
   * What kind of material a reference is, as the reading judged it or as the caller set it:
   * `cel_anime` (cel anime), `western_animation` (Western animation), `3d_animation` (3D
   * animation), `live_action` (live action), `ugc` (a creator video), `product` (a product shot),
   * `unknown` (not sure yet). It steers how a drop directs and reviews the work.
   */
  referenceClass: ReferenceClass;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsReferenceClassRequestProperties: s.Shape<V1EngineRunsReferenceClassRequest> = {
  revision: s.optional(s.int()),
  referenceClass: referenceClassSchema,
  _keysMap: {
    referenceClass: "reference_class",
  },
};

export const v1EngineRunsReferenceClassRequestInternalSchema: Schema<V1EngineRunsReferenceClassRequest> =
  s.object<V1EngineRunsReferenceClassRequest>(v1EngineRunsReferenceClassRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsReferenceClassRequestSchema: Schema<V1EngineRunsReferenceClassRequest> =
  s.lazySchema(() =>
    s.object<V1EngineRunsReferenceClassRequest>(
      {
        ...v1EngineRunsReferenceClassRequestProperties,
        revision: s.optional(s.int().check(s.gte(0))),
      },
      { additionalProperties: s.json() },
    ),
  );
