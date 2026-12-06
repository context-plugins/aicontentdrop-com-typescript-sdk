import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropBoardArtifactSchema, type DropBoardArtifact } from "./drop-board-artifact.js";
import {
  dropBriefArtifactInternalSchema,
  dropBriefArtifactSchema,
  type DropBriefArtifact,
} from "./drop-brief-artifact.js";
import { dropConceptArtifactSchema, type DropConceptArtifact } from "./drop-concept-artifact.js";
import {
  dropMediaArtifactInternalSchema,
  dropMediaArtifactSchema,
  type DropMediaArtifact,
} from "./drop-media-artifact.js";
import { dropQuestionsArtifactSchema, type DropQuestionsArtifact } from "./drop-questions-artifact.js";
import { dropQuoteSchema, type DropQuote } from "./drop-quote.js";
import {
  dropResearchArtifactInternalSchema,
  dropResearchArtifactSchema,
  type DropResearchArtifact,
} from "./drop-research-artifact.js";
import { dropStoryboardArtifactSchema, type DropStoryboardArtifact } from "./drop-storyboard-artifact.js";

/**
 * Everything a drop has made, keyed by kind and then by id. An artifact enters once and is
 * referenced afterwards, so ids stay stable for the life of the drop. Instructions sent to a
 * producer, internal model ids and job references are not part of this projection and never appear.
 */
export type DropEntities = {
  /**
   * The settled brief, at `current`: what is being made, for what, how long, on which recipe, and
   * what a reference showed.
   */
  brief?: Record<string, DropBriefArtifact>;
  videos?: Record<string, DropMediaArtifact>;
  images?: Record<string, DropMediaArtifact>;
  ads?: Record<string, DropMediaArtifact>;
  /** Research rows read for this drop. */
  research?: Record<string, DropResearchArtifact>;
  /** Angles, each bound to the research ids it rests on. */
  concepts?: Record<string, DropConceptArtifact>;
  storyboards?: Record<string, DropStoryboardArtifact>;
  /** The board this drop builds on, with its link. */
  boards?: Record<string, DropBoardArtifact>;
  quotes?: Record<string, DropQuote>;
  /** The questions the drop is waiting on, at `current`, while it has any. */
  questions?: Record<string, DropQuestionsArtifact>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropEntitiesProperties: s.Shape<DropEntities> = {
  brief: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropBriefArtifactInternalSchema),
    ),
  ),
  videos: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropMediaArtifactInternalSchema),
    ),
  ),
  images: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropMediaArtifactInternalSchema),
    ),
  ),
  ads: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropMediaArtifactInternalSchema),
    ),
  ),
  research: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropResearchArtifactInternalSchema),
    ),
  ),
  concepts: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropConceptArtifactSchema),
    ),
  ),
  storyboards: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropStoryboardArtifactSchema),
    ),
  ),
  boards: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropBoardArtifactSchema),
    ),
  ),
  quotes: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropQuoteSchema),
    ),
  ),
  questions: s.optional(
    s.record(
      s.string(),
      s.lazy(() => dropQuestionsArtifactSchema),
    ),
  ),
};

export const dropEntitiesInternalSchema: Schema<DropEntities> = s.object<DropEntities>(
  dropEntitiesProperties,
  { additionalProperties: s.json() },
);

export const dropEntitiesSchema: Schema<DropEntities> = s.lazySchema(() =>
  s.object<DropEntities>(
    {
      ...dropEntitiesProperties,
      brief: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dropBriefArtifactSchema),
        ),
      ),
      videos: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dropMediaArtifactSchema),
        ),
      ),
      images: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dropMediaArtifactSchema),
        ),
      ),
      ads: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dropMediaArtifactSchema),
        ),
      ),
      research: s.optional(
        s.record(
          s.string(),
          s.lazy(() => dropResearchArtifactSchema),
        ),
      ),
    },
    { additionalProperties: s.json() },
  ),
);
