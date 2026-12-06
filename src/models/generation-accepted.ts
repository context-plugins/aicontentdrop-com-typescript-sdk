import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { generationJobInternalSchema, generationJobSchema, type GenerationJob } from "./generation-job.js";

/**
 * 202 from either generation endpoint. `video` carries the job for images too — one shape across
 * both so a client needs one parser.
 */
export type GenerationAccepted = {
  /** true when X-Sandbox: true was sent. Nothing was generated and no credits were spent. */
  sandbox?: boolean;
  /**
   * A submitted generation. Submit-and-poll: this is the acknowledgement, not the result. Poll GET
   * /v1/videos/{id} until status is completed or failed.
   */
  video: GenerationJob;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const generationAcceptedProperties: s.Shape<GenerationAccepted> = {
  sandbox: s.optional(s.boolean()),
  video: generationJobInternalSchema,
};

export const generationAcceptedInternalSchema: Schema<GenerationAccepted> = s.object<GenerationAccepted>(
  generationAcceptedProperties,
  { additionalProperties: s.json() },
);

export const generationAcceptedSchema: Schema<GenerationAccepted> = s.lazySchema(() =>
  s.object<GenerationAccepted>(
    {
      ...generationAcceptedProperties,
      video: generationJobSchema,
    },
    { additionalProperties: s.json() },
  ),
);
