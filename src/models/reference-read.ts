import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindImageSchema, type KindImage } from "./kind-image.js";
import { referenceClassSchema, type ReferenceClass } from "./reference-class.js";
import {
  referenceFactsInternalSchema,
  referenceFactsSchema,
  type ReferenceFacts,
} from "./reference-facts.js";
import { statusReferenceReadSchema, type StatusReferenceRead } from "./status-reference-read.js";

/** What is known about one stored reference, in words only. The media is never returned. */
export type ReferenceRead = {
  referenceId: string;
  kind: KindImage;
  /**
   * `analyzing` while it is being read, `ready` once the words are in, `failed` when the reading
   * did not finish (`error_message` says why). A reading in the background reaches `ready` or
   * `failed` by itself.
   */
  status: StatusReferenceRead;
  /**
   * What kind of material a reference is, as the reading judged it or as the caller set it:
   * `cel_anime` (cel anime), `western_animation` (Western animation), `3d_animation` (3D
   * animation), `live_action` (live action), `ugc` (a creator video), `product` (a product shot),
   * `unknown` (not sure yet). It steers how a drop directs and reviews the work.
   */
  referenceClass?: ReferenceClass;
  confidence?: number;
  /**
   * What was seen in a reference, in words only: no frame, thumbnail or link to the media ever
   * appears here. An answer always carries every list, empty when nothing of that kind was seen.
   */
  facts?: ReferenceFacts;
  /** Only when `status` is `failed`: why, in plain words. */
  errorMessage?: string;
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceReadProperties: s.Shape<ReferenceRead> = {
  referenceId: s.string(),
  kind: kindImageSchema,
  status: statusReferenceReadSchema,
  referenceClass: s.optional(s.lazy(() => referenceClassSchema)),
  confidence: s.optional(s.float64()),
  facts: s.optional(s.lazy(() => referenceFactsInternalSchema)),
  errorMessage: s.optional(s.string()),
  createdAt: s.dateTime(),
  _keysMap: {
    referenceId: "reference_id",
    referenceClass: "reference_class",
    errorMessage: "error_message",
    createdAt: "created_at",
  },
};

export const referenceReadInternalSchema: Schema<ReferenceRead> = s.object<ReferenceRead>(
  referenceReadProperties,
  { additionalProperties: s.json() },
);

export const referenceReadSchema: Schema<ReferenceRead> = s.lazySchema(() =>
  s.object<ReferenceRead>(
    {
      ...referenceReadProperties,
      confidence: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      facts: s.optional(s.lazy(() => referenceFactsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
