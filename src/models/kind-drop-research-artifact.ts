import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Absent means an ad the search returned. */
export const KindDropResearchArtifact = {
  Ad: "ad",
  Format: "format",
} as const;
export type KindDropResearchArtifact =
  | (typeof KindDropResearchArtifact)[keyof typeof KindDropResearchArtifact]
  | (string & {});

export const kindDropResearchArtifactSchema: EnumSchema<KindDropResearchArtifact> =
  s.enumOf<KindDropResearchArtifact>(KindDropResearchArtifact);
