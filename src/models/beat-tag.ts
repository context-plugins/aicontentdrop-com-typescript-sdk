import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const BeatTag = {
  Action: "action",
  Camera: "camera",
  Vfx: "vfx",
  Dialogue: "dialogue",
  Product: "product",
  Emotion: "emotion",
  Transition: "transition",
  Performance: "performance",
} as const;
export type BeatTag = (typeof BeatTag)[keyof typeof BeatTag] | (string & {});

export const beatTagSchema: EnumSchema<BeatTag> = s.enumOf<BeatTag>(BeatTag);
