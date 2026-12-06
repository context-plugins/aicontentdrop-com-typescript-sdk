import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  statusAiContentDropGenerationApiSchema,
  type StatusAiContentDropGenerationApi,
} from "./status-ai-content-drop-generation-api.js";

/**
 * A submitted generation. Submit-and-poll: this is the acknowledgement, not the result. Poll GET
 * /v1/videos/{id} until status is completed or failed.
 */
export type GenerationJob = {
  /** Poll this id. A sandbox job is prefixed `sandbox_`. */
  id: string;
  title?: string | null;
  status: StatusAiContentDropGenerationApi;
  /** Normalised model id the job was routed to. */
  aiModel?: string | null;
  /**
   * 0 at submission. Billing is post-deduct: credits are charged only when the generation succeeds.
   */
  creditsUsed?: number;
  videoUrl?: string | null;
  imageUrl?: string | null;
  note?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generationJobProperties: s.Shape<GenerationJob> = {
  id: s.string(),
  title: s.optionalNullable(s.string()),
  status: statusAiContentDropGenerationApiSchema,
  aiModel: s.optionalNullable(s.string()),
  creditsUsed: s.optional(s.float64()),
  videoUrl: s.optionalNullable(s.string()),
  imageUrl: s.optionalNullable(s.string()),
  note: s.optionalNullable(s.string()),
};

export const generationJobInternalSchema: Schema<GenerationJob> = s.object<GenerationJob>(
  generationJobProperties,
  { additionalProperties: s.json() },
);

export const generationJobSchema: Schema<GenerationJob> = s.lazySchema(() =>
  s.object<GenerationJob>(
    {
      ...generationJobProperties,
      videoUrl: s.optionalNullable(s.string().check(s.url())),
      imageUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
