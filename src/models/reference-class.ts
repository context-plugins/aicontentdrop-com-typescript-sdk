import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * What kind of material a reference is, as the reading judged it or as the caller set it:
 * `cel_anime` (cel anime), `western_animation` (Western animation), `3d_animation` (3D animation),
 * `live_action` (live action), `ugc` (a creator video), `product` (a product shot), `unknown` (not
 * sure yet). It steers how a drop directs and reviews the work.
 */
export const ReferenceClass = {
  CelAnime: "cel_anime",
  WesternAnimation: "western_animation",
  _3DAnimation: "3d_animation",
  LiveAction: "live_action",
  Ugc: "ugc",
  Product: "product",
  Unknown: "unknown",
} as const;
export type ReferenceClass = (typeof ReferenceClass)[keyof typeof ReferenceClass] | (string & {});

export const referenceClassSchema: EnumSchema<ReferenceClass> = s.enumOf<ReferenceClass>(ReferenceClass);
