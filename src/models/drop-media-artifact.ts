import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropArtifactActionSchema, type DropArtifactAction } from "./drop-artifact-action.js";
import { dropMediaSchema, type DropMedia } from "./drop-media.js";
import {
  dropPieceReviewInternalSchema,
  dropPieceReviewSchema,
  type DropPieceReview,
} from "./drop-piece-review.js";

/**
 * One rendered video, image or ad. `model_label` is the product name, never an internal id.
 * `review` appears once the piece has been reviewed; `actions` appears only on GET
 * /v1/engine/runs/{id}, and only when there is something to offer.
 */
export type DropMediaArtifact = {
  id: string;
  createdAt?: Date;
  /**
   * Where the piece is: `queued`, `generating` or `running`, `done` or `succeeded`, or `failed`.
   * `media.status` says whether it can be shown.
   */
  status: string;
  /** Present only once `media.status` is `ready`. */
  url?: string;
  thumbnail?: string;
  /** Whether a piece of media is ready to show. `url` is present only while `status` is `ready`. */
  media: DropMedia;
  modelLabel?: string;
  creditsUsed?: number;
  durationSeconds?: number;
  error?: string;
  /**
   * How a finished piece was reviewed, in words: a 0-100 score, a verdict, the reasons and the
   * notes. It appears where `features.judge` on GET /v1/engine/lanes is on, once the piece has been
   * looked at. No model id appears here: `offer` names the alternative by its product label.
   */
  review?: DropPieceReview;
  /** What can be done to this piece now, for POST /v1/engine/runs/{id}/actions/{actionId}. */
  actions?: DropArtifactAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropMediaArtifactProperties: s.Shape<DropMediaArtifact> = {
  id: s.string(),
  createdAt: s.optional(s.dateTime()),
  status: s.string(),
  url: s.optional(s.string()),
  thumbnail: s.optional(s.string()),
  media: dropMediaSchema,
  modelLabel: s.optional(s.string()),
  creditsUsed: s.optional(s.float64()),
  durationSeconds: s.optional(s.float64()),
  error: s.optional(s.string()),
  review: s.optional(s.lazy(() => dropPieceReviewInternalSchema)),
  actions: s.optional(s.array(s.lazy(() => dropArtifactActionSchema))),
  _keysMap: {
    createdAt: "created_at",
    modelLabel: "model_label",
    creditsUsed: "credits_used",
    durationSeconds: "duration_seconds",
  },
};

export const dropMediaArtifactInternalSchema: Schema<DropMediaArtifact> = s.object<DropMediaArtifact>(
  dropMediaArtifactProperties,
  { additionalProperties: s.json() },
);

export const dropMediaArtifactSchema: Schema<DropMediaArtifact> = s.lazySchema(() =>
  s.object<DropMediaArtifact>(
    {
      ...dropMediaArtifactProperties,
      url: s.optional(s.string().check(s.url())),
      thumbnail: s.optional(s.string().check(s.url())),
      review: s.optional(s.lazy(() => dropPieceReviewSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
