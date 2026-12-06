import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusAiContentDropGenerationApi = {
  Generating: "generating",
  Completed: "completed",
  Failed: "failed",
  Timeout: "timeout",
} as const;
export type StatusAiContentDropGenerationApi =
  | (typeof StatusAiContentDropGenerationApi)[keyof typeof StatusAiContentDropGenerationApi]
  | (string & {});

export const statusAiContentDropGenerationApiSchema: EnumSchema<StatusAiContentDropGenerationApi> =
  s.enumOf<StatusAiContentDropGenerationApi>(StatusAiContentDropGenerationApi);
