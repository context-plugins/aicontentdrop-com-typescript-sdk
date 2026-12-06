import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandInternalSchema, brandSchema, type Brand } from "./brand.js";
import { dropBriefInternalSchema, dropBriefSchema, type DropBrief } from "./drop-brief.js";
import {
  dropDirectorNoteInternalSchema,
  dropDirectorNoteSchema,
  type DropDirectorNote,
} from "./drop-director-note.js";
import { referenceClassSchema, type ReferenceClass } from "./reference-class.js";
import {
  referenceFactsInternalSchema,
  referenceFactsSchema,
  type ReferenceFacts,
} from "./reference-facts.js";
import { sourceSchema, type Source } from "./source.js";

/** The drop's settled brief, kept at `run.entities.brief.current`, with what was read for it. */
export type DropBriefArtifact = {
  /** @default "current" */
  id?: "current";
  /**
   * What is being made, for what, how long, on which recipe. Every field is optional: a brief is
   * filled in as it is settled. `reference_class` and `reference_facts` are settings, not
   * questions: send the `facts` POST /v1/engine/analyze answered to skip the drop's own reading
   * step, which otherwise copies that reading, or waits for it while a long clip is still being
   * read; send a class to choose it yourself.
   */
  brief: DropBrief;
  /** Where the fields came from. */
  source: Source;
  /** Field name to a number between 0 and 1, for the fields that were judged. */
  confidence?: Record<string, number>;
  /** The page the brief was read from, captured on this application's own storage. */
  screenshotUrl?: string;
  /** What a page read learned about the product. */
  brand?: Brand;
  readAt?: Date;
  /** The Director's notes: which directions this drop planned with, and why. */
  directorNotes?: DropDirectorNote[];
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
  /** The reference this brief was made from: GET /v1/engine/references/{id} reads its words. */
  referenceId?: string;
  createdAt?: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropBriefArtifactProperties: s.Shape<DropBriefArtifact> = {
  id: s.defaulted(s.literal("current"), "current"),
  brief: dropBriefInternalSchema,
  source: sourceSchema,
  confidence: s.optional(s.record(s.string(), s.float64())),
  screenshotUrl: s.optional(s.string()),
  brand: s.optional(s.lazy(() => brandInternalSchema)),
  readAt: s.optional(s.dateTime()),
  directorNotes: s.optional(s.array(s.lazy(() => dropDirectorNoteInternalSchema))),
  referenceClass: s.optional(s.lazy(() => referenceClassSchema)),
  referenceFacts: s.optional(s.lazy(() => referenceFactsInternalSchema)),
  referenceId: s.optional(s.string()),
  createdAt: s.optional(s.dateTime()),
  _keysMap: {
    screenshotUrl: "screenshot_url",
    readAt: "read_at",
    directorNotes: "director_notes",
    referenceClass: "reference_class",
    referenceFacts: "reference_facts",
    referenceId: "reference_id",
    createdAt: "created_at",
  },
};

export const dropBriefArtifactInternalSchema: Schema<DropBriefArtifact> = s.object<DropBriefArtifact>(
  dropBriefArtifactProperties,
  { additionalProperties: s.json() },
);

export const dropBriefArtifactSchema: Schema<DropBriefArtifact> = s.lazySchema(() =>
  s.object<DropBriefArtifact>(
    {
      ...dropBriefArtifactProperties,
      brief: dropBriefSchema,
      screenshotUrl: s.optional(s.string().check(s.url())),
      brand: s.optional(s.lazy(() => brandSchema)),
      directorNotes: s.optional(s.array(s.lazy(() => dropDirectorNoteSchema)).check(s.maxLength(12))),
      referenceFacts: s.optional(s.lazy(() => referenceFactsSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
