import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { imageRefInternalSchema, imageRefSchema, type ImageRef } from "./image-ref.js";

export type V1GenerateVideoRequest = {
  /** What to generate, in natural language */
  prompt: string;
  /** Model ID from /v1/models (e.g. kling_3_0). Omit to let the platform choose. */
  aiModel?: string;
  /** Clip length in seconds (model-dependent caps apply) @default 5 */
  duration?: number;
  /** 16:9, 9:16, or 1:1 @default "16:9" */
  aspectRatio?: string;
  /** @default "cinematic" */
  style?: string;
  negativePrompt?: string;
  /** Optional image-to-video conditioning; must be a public https:// URL */
  imageUrl?: string;
  /** Multi-image references for models that support them */
  imageRefs?: ImageRef[];
  /** Convenience for a last_frame reference */
  endFrameUrl?: string;
  quality?: string;
  resolution?: string;
  mode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1GenerateVideoRequestProperties: s.Shape<V1GenerateVideoRequest> = {
  prompt: s.string(),
  aiModel: s.optional(s.string()),
  duration: s.defaulted(s.float64(), 5),
  aspectRatio: s.defaulted(s.string(), "16:9"),
  style: s.defaulted(s.string(), "cinematic"),
  negativePrompt: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  imageRefs: s.optional(s.array(s.lazy(() => imageRefInternalSchema))),
  endFrameUrl: s.optional(s.string()),
  quality: s.optional(s.string()),
  resolution: s.optional(s.string()),
  mode: s.optional(s.string()),
};

export const v1GenerateVideoRequestInternalSchema: Schema<V1GenerateVideoRequest> =
  s.object<V1GenerateVideoRequest>(v1GenerateVideoRequestProperties, { additionalProperties: s.json() });

export const v1GenerateVideoRequestSchema: Schema<V1GenerateVideoRequest> = s.lazySchema(() =>
  s.object<V1GenerateVideoRequest>(
    {
      ...v1GenerateVideoRequestProperties,
      imageUrl: s.optional(s.string().check(s.url())),
      imageRefs: s.optional(s.array(s.lazy(() => imageRefSchema))),
      endFrameUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
