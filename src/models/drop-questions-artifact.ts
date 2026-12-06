import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropQuestionSchema, type DropQuestion } from "./drop-question.js";
import {
  sourceDropQuestionsArtifactSchema,
  type SourceDropQuestionsArtifact,
} from "./source-drop-questions-artifact.js";

/**
 * The questions a drop is waiting on, at `current`. Answer them with POST
 * /v1/engine/runs/{id}/answer, keyed by their ids.
 */
export type DropQuestionsArtifact = {
  /** @default "current" */
  id?: "current";
  questions: DropQuestion[];
  askedAt: Date;
  /** Present once they were answered. */
  answeredAt?: Date;
  /** `intake` when the brief itself was unsettled; `turn` when a planning turn asked. */
  source: SourceDropQuestionsArtifact;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropQuestionsArtifactSchema: Schema<DropQuestionsArtifact> = s.object<DropQuestionsArtifact>(
  {
    id: s.defaulted(s.literal("current"), "current"),
    questions: s.array(s.lazy(() => dropQuestionSchema)),
    askedAt: s.dateTime(),
    answeredAt: s.optional(s.dateTime()),
    source: sourceDropQuestionsArtifactSchema,
    _keysMap: {
      askedAt: "asked_at",
      answeredAt: "answered_at",
    },
  },
  { additionalProperties: s.json() },
);
