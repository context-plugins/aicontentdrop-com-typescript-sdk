import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { beatTagSchema, type BeatTag } from "./beat-tag.js";

/** One shot of a reference, in plain words. */
export type ReferenceShot = {
  index: number;
  /** The shot size: close-up, medium, wide and so on. */
  size: string;
  /** What the camera does: static, slow push-in, handheld follow and so on. */
  camera: string;
  /** What happens in the shot. */
  action: string;
  /** The kinds of beat the shot carries. */
  beatTags?: BeatTag[];
  durationSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceShotProperties: s.Shape<ReferenceShot> = {
  index: s.int(),
  size: s.string(),
  camera: s.string(),
  action: s.string(),
  beatTags: s.optional(s.array(s.lazy(() => beatTagSchema))),
  durationSeconds: s.optional(s.float64()),
};

export const referenceShotInternalSchema: Schema<ReferenceShot> = s.object<ReferenceShot>(
  referenceShotProperties,
  { additionalProperties: s.json() },
);

export const referenceShotSchema: Schema<ReferenceShot> = s.lazySchema(() =>
  s.object<ReferenceShot>(
    {
      ...referenceShotProperties,
      index: s.int().check(s.gte(0)),
      size: s.string().check(s.maxLength(40)),
      camera: s.string().check(s.maxLength(120)),
      action: s.string().check(s.maxLength(400)),
      beatTags: s.optional(s.array(s.lazy(() => beatTagSchema)).check(s.maxLength(4))),
      durationSeconds: s.optional(s.float64().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
