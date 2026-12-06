import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropArtifactActionSchema, type DropArtifactAction } from "./drop-artifact-action.js";
import { dropStoryboardShotSchema, type DropStoryboardShot } from "./drop-storyboard-shot.js";

/** A storyboard, shot by shot. */
export type DropStoryboardArtifact = {
  id: string;
  createdAt?: Date;
  shotCount: number;
  totalDurationSeconds?: number;
  shots: DropStoryboardShot[];
  /** Only on GET /v1/engine/runs/{id}: what can be done to this item now. */
  actions?: DropArtifactAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropStoryboardArtifactSchema: Schema<DropStoryboardArtifact> = s.object<DropStoryboardArtifact>(
  {
    id: s.string(),
    createdAt: s.optional(s.dateTime()),
    shotCount: s.int(),
    totalDurationSeconds: s.optional(s.float64()),
    shots: s.array(s.lazy(() => dropStoryboardShotSchema)),
    actions: s.optional(s.array(s.lazy(() => dropArtifactActionSchema))),
    _keysMap: {
      createdAt: "created_at",
      shotCount: "shot_count",
      totalDurationSeconds: "total_duration_seconds",
    },
  },
  { additionalProperties: s.json() },
);
