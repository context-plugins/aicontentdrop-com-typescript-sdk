import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which bucket of this drop's artifacts the ids live in. */
export const Bucket = {
  Brief: "brief",
  Videos: "videos",
  Images: "images",
  Ads: "ads",
  Research: "research",
  Concepts: "concepts",
  Storyboards: "storyboards",
  Boards: "boards",
  Quotes: "quotes",
} as const;
export type Bucket = (typeof Bucket)[keyof typeof Bucket] | (string & {});

export const bucketSchema: EnumSchema<Bucket> = s.enumOf<Bucket>(Bucket);
