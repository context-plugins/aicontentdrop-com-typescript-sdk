import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindImageSchema, type KindImage } from "./kind-image.js";
import { referenceClassSchema, type ReferenceClass } from "./reference-class.js";
import {
  referenceFactsInternalSchema,
  referenceFactsSchema,
  type ReferenceFacts,
} from "./reference-facts.js";

/**
 * The reference was stored and read. The media itself is never returned, and the file itself is
 * deleted once it is read, and only the words are kept: `reference_url` names the stored reference
 * for this account so a brief can point at it, and it is not a download link.
 */
export type ReferenceReady = {
  /** Reads the words back with GET /v1/engine/references/{id}. */
  referenceId: string;
  kind: KindImage;
  /**
   * Goes into POST /v1/engine/chat as `brief.reference: {"kind": "upload", "url":
   * <reference_url>}`.
   */
  referenceUrl: string;
  /** @default "ready" */
  status?: "ready";
  /**
   * What kind of material a reference is, as the reading judged it or as the caller set it:
   * `cel_anime` (cel anime), `western_animation` (Western animation), `3d_animation` (3D
   * animation), `live_action` (live action), `ugc` (a creator video), `product` (a product shot),
   * `unknown` (not sure yet). It steers how a drop directs and reviews the work.
   */
  referenceClass: ReferenceClass;
  /** How sure the reading is of the class, from 0 to 1. */
  confidence: number;
  /**
   * What was seen in a reference, in words only: no frame, thumbnail or link to the media ever
   * appears here. An answer always carries every list, empty when nothing of that kind was seen.
   */
  facts: ReferenceFacts;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceReadyProperties: s.Shape<ReferenceReady> = {
  referenceId: s.string(),
  kind: kindImageSchema,
  referenceUrl: s.string(),
  status: s.defaulted(s.literal("ready"), "ready"),
  referenceClass: referenceClassSchema,
  confidence: s.float64(),
  facts: referenceFactsInternalSchema,
  _keysMap: {
    referenceId: "reference_id",
    referenceUrl: "reference_url",
    referenceClass: "reference_class",
  },
};

export const referenceReadyInternalSchema: Schema<ReferenceReady> = s.object<ReferenceReady>(
  referenceReadyProperties,
  { additionalProperties: s.json() },
);

export const referenceReadySchema: Schema<ReferenceReady> = s.lazySchema(() =>
  s.object<ReferenceReady>(
    {
      ...referenceReadyProperties,
      referenceUrl: s.string().check(s.url()),
      confidence: s.float64().check(s.gte(0), s.lte(1)),
      facts: referenceFactsSchema,
    },
    { additionalProperties: s.json() },
  ),
);
