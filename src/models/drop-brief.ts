import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { durationSSchema, type DurationS } from "./duration-s.js";
import { goalSchema, type Goal } from "./goal.js";
import { laneSchema, type Lane } from "./lane.js";
import { referenceClassSchema, type ReferenceClass } from "./reference-class.js";
import {
  referenceFactsInternalSchema,
  referenceFactsSchema,
  type ReferenceFacts,
} from "./reference-facts.js";
import { referenceInternalSchema, referenceSchema, type Reference } from "./reference.js";
import { typeSchema, type Type } from "./type.js";

/**
 * What is being made, for what, how long, on which recipe. Every field is optional: a brief is
 * filled in as it is settled. `reference_class` and `reference_facts` are settings, not questions:
 * send the `facts` POST /v1/engine/analyze answered to skip the drop's own reading step, which
 * otherwise copies that reading, or waits for it while a long clip is still being read; send a
 * class to choose it yourself.
 */
export type DropBrief = {
  type?: Type;
  goal?: Goal;
  /** Running time in seconds. A still image has none. */
  durationS?: DurationS;
  /**
   * Which recipe to follow. GET /v1/engine/lanes says which ones are open for this account; a
   * closed one is refused with its reason.
   */
  lane?: Lane;
  /**
   * Where the material comes from. `upload` carries its url (for a reference read by POST
   * /v1/engine/analyze, the `reference_url` it answered) and `template` its template id; a
   * reference missing either is not one.
   */
  reference?: Reference;
  /** A pinned model. Absent means the recipe's own default, revealed before anything is charged. */
  model?: Record<string, unknown>;
  /**
   * What kind of material a reference is, as the reading judged it or as the caller set it:
   * `cel_anime` (cel anime), `western_animation` (Western animation), `3d_animation` (3D
   * animation), `live_action` (live action), `ugc` (a creator video), `product` (a product shot),
   * `unknown` (not sure yet). It steers how a drop directs and reviews the work.
   */
  referenceClass?: ReferenceClass;
  /**
   * What was seen in a reference, in words only: no frame, thumbnail or link to the media ever
   * appears here. An answer always carries every list, empty when nothing of that kind was seen.
   */
  referenceFacts?: ReferenceFacts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropBriefProperties: s.Shape<DropBrief> = {
  type: s.optional(s.lazy(() => typeSchema)),
  goal: s.optional(s.lazy(() => goalSchema)),
  durationS: s.optional(s.lazy(() => durationSSchema)),
  lane: s.optional(s.lazy(() => laneSchema)),
  reference: s.optional(s.lazy(() => referenceInternalSchema)),
  model: s.optional(s.record(s.string(), s.unknown())),
  referenceClass: s.optional(s.lazy(() => referenceClassSchema)),
  referenceFacts: s.optional(s.lazy(() => referenceFactsInternalSchema)),
  _keysMap: {
    durationS: "duration_s",
    referenceClass: "reference_class",
    referenceFacts: "reference_facts",
  },
};

export const dropBriefInternalSchema: Schema<DropBrief> = s.object<DropBrief>(dropBriefProperties, {
  additionalProperties: s.json(),
});

export const dropBriefSchema: Schema<DropBrief> = s.lazySchema(() =>
  s.object<DropBrief>(
    {
      ...dropBriefProperties,
      reference: s.optional(s.lazy(() => referenceSchema)),
      referenceFacts: s.optional(s.lazy(() => referenceFactsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
