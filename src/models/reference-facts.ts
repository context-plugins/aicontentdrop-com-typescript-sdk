import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { castInternalSchema, castSchema, type Cast } from "./cast.js";
import { lookInternalSchema, lookSchema, type Look } from "./look.js";
import { referenceShotInternalSchema, referenceShotSchema, type ReferenceShot } from "./reference-shot.js";

/**
 * What was seen in a reference, in words only: no frame, thumbnail or link to the media ever
 * appears here. An answer always carries every list, empty when nothing of that kind was seen.
 */
export type ReferenceFacts = {
  /** The reference in a few sentences. */
  summary: string;
  /** One entry per shot, in order. */
  shots?: ReferenceShot[];
  /** The people and characters in it. */
  cast?: Cast[];
  /** The visual style. */
  look: Look;
  /** Dialogue or on-screen words heard or read, in order. */
  lines?: string[];
  durationSeconds?: number;
  /** How many frames were read to write this. */
  frameCount: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceFactsProperties: s.Shape<ReferenceFacts> = {
  summary: s.string(),
  shots: s.optional(s.array(s.lazy(() => referenceShotInternalSchema))),
  cast: s.optional(s.array(s.lazy(() => castInternalSchema))),
  look: lookInternalSchema,
  lines: s.optional(s.array(s.string())),
  durationSeconds: s.optional(s.float64()),
  frameCount: s.int(),
};

export const referenceFactsInternalSchema: Schema<ReferenceFacts> = s.object<ReferenceFacts>(
  referenceFactsProperties,
  { additionalProperties: s.json() },
);

export const referenceFactsSchema: Schema<ReferenceFacts> = s.lazySchema(() =>
  s.object<ReferenceFacts>(
    {
      ...referenceFactsProperties,
      summary: s.string().check(s.maxLength(600)),
      shots: s.optional(s.array(s.lazy(() => referenceShotSchema)).check(s.maxLength(60))),
      cast: s.optional(s.array(s.lazy(() => castSchema)).check(s.maxLength(12))),
      look: lookSchema,
      lines: s.optional(s.array(s.string().check(s.maxLength(200))).check(s.maxLength(40))),
      durationSeconds: s.optional(s.float64().check(s.gte(0))),
      frameCount: s.int().check(s.gte(0)),
    },
    { additionalProperties: s.json() },
  ),
);
