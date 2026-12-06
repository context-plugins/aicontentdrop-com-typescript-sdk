import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** `intake` when the brief itself was unsettled; `turn` when a planning turn asked. */
export const SourceDropQuestionsArtifact = {
  Turn: "turn",
  Intake: "intake",
} as const;
export type SourceDropQuestionsArtifact =
  | (typeof SourceDropQuestionsArtifact)[keyof typeof SourceDropQuestionsArtifact]
  | (string & {});

export const sourceDropQuestionsArtifactSchema: EnumSchema<SourceDropQuestionsArtifact> =
  s.enumOf<SourceDropQuestionsArtifact>(SourceDropQuestionsArtifact);
