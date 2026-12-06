import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropArtifactActionSchema, type DropArtifactAction } from "./drop-artifact-action.js";
import {
  kindDropResearchArtifactSchema,
  type KindDropResearchArtifact,
} from "./kind-drop-research-artifact.js";

/**
 * One research row: an ad the search returned, or (`kind: format`) one of the platform's proven ad
 * formats ranked against the brief. `demo` and `analysed` travel with every row, so a sample is
 * never shown as observed and a metadata pass is never shown as watched.
 */
export type DropResearchArtifact = {
  id: string;
  createdAt?: Date;
  platform?: string;
  title?: string;
  thumbnail?: string;
  /** True for a sample row from a source that had no live data. Never presented as observed. */
  demo: boolean;
  /** True when this row carries a recorded analysis. */
  analysed: boolean;
  /** The breakdown this drop paid for, when it did. */
  decoded?: Record<string, unknown>;
  /** Absent means an ad the search returned. */
  kind?: KindDropResearchArtifact;
  /** Only on a format row: how well it fits the brief. */
  fit?: number;
  /** Why the row ranked where it did, in one line. */
  whyMatched?: string;
  group?: string;
  confidence?: number;
  /** Only on GET /v1/engine/runs/{id}: what can be done to this item now. */
  actions?: DropArtifactAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropResearchArtifactProperties: s.Shape<DropResearchArtifact> = {
  id: s.string(),
  createdAt: s.optional(s.dateTime()),
  platform: s.optional(s.string()),
  title: s.optional(s.string()),
  thumbnail: s.optional(s.string()),
  demo: s.boolean(),
  analysed: s.boolean(),
  decoded: s.optional(s.record(s.string(), s.unknown())),
  kind: s.optional(s.lazy(() => kindDropResearchArtifactSchema)),
  fit: s.optional(s.float64()),
  whyMatched: s.optional(s.string()),
  group: s.optional(s.string()),
  confidence: s.optional(s.float64()),
  actions: s.optional(s.array(s.lazy(() => dropArtifactActionSchema))),
  _keysMap: {
    createdAt: "created_at",
  },
};

export const dropResearchArtifactInternalSchema: Schema<DropResearchArtifact> =
  s.object<DropResearchArtifact>(dropResearchArtifactProperties, { additionalProperties: s.json() });

export const dropResearchArtifactSchema: Schema<DropResearchArtifact> = s.lazySchema(() =>
  s.object<DropResearchArtifact>(
    {
      ...dropResearchArtifactProperties,
      thumbnail: s.optional(s.string().check(s.url())),
      fit: s.optional(s.float64().check(s.gte(0), s.lte(1))),
      confidence: s.optional(s.float64().check(s.gte(0), s.lte(1))),
    },
    { additionalProperties: s.json() },
  ),
);
