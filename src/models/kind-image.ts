import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindImage = {
  Image: "image",
  Video: "video",
} as const;
export type KindImage = (typeof KindImage)[keyof typeof KindImage] | (string & {});

export const kindImageSchema: EnumSchema<KindImage> = s.enumOf<KindImage>(KindImage);
