import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accessSchema, type Access } from "./access.js";
import { dropLaneSchema, type DropLane } from "./drop-lane.js";
import { featuresSchema, type Features } from "./features.js";

/**
 * Every recipe a drop can follow, whether this account may start drops, and which optional parts
 * are on for it. Reading it grants nothing: every write checks again.
 */
export type DropLanes = {
  lanes: DropLane[];
  access: Access;
  features: Features;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropLanesSchema: Schema<DropLanes> = s.object<DropLanes>(
  {
    lanes: s.array(s.lazy(() => dropLaneSchema)),
    access: accessSchema,
    features: featuresSchema,
  },
  { additionalProperties: s.json() },
);
