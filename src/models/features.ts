import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Features = {
  /**
   * POST /v1/engine/analyze answers for this account. When false it is refused with 403
   * `vision_unavailable`.
   */
  referenceIntake: boolean;
  /** Finished pieces of this account's drops are reviewed and carry `review`. */
  judge: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const featuresSchema: Schema<Features> = s.object<Features>(
  {
    referenceIntake: s.boolean(),
    judge: s.boolean(),
    _keysMap: {
      referenceIntake: "reference_intake",
    },
  },
  { additionalProperties: s.json() },
);
