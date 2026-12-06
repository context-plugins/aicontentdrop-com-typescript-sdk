import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropArtifactActionSchema, type DropArtifactAction } from "./drop-artifact-action.js";

/** One angle, bound to the research rows it rests on. */
export type DropConceptArtifact = {
  id: string;
  createdAt?: Date;
  angle: string;
  hook?: string;
  rationale?: string;
  /** Ids in `research` this concept rests on. */
  evidence?: string[];
  /** Only on GET /v1/engine/runs/{id}: what can be done to this item now. */
  actions?: DropArtifactAction[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropConceptArtifactSchema: Schema<DropConceptArtifact> = s.object<DropConceptArtifact>(
  {
    id: s.string(),
    createdAt: s.optional(s.dateTime()),
    angle: s.string(),
    hook: s.optional(s.string()),
    rationale: s.optional(s.string()),
    evidence: s.optional(s.array(s.string())),
    actions: s.optional(s.array(s.lazy(() => dropArtifactActionSchema))),
    _keysMap: {
      createdAt: "created_at",
    },
  },
  { additionalProperties: s.json() },
);
