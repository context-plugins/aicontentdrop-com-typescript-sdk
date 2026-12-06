import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1GenerateImageRequest = {
  prompt: string;
  /** Image model ID from /v1/models?type=image */
  model?: string;
  negativePrompt?: string;
  imageSize?: string;
  width?: number;
  height?: number;
  seed?: number;
  steps?: number;
  outputFormat?: string;
  /** Source image for image-to-image models */
  imageUrl?: string;
  imageUrls?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1GenerateImageRequestProperties: s.Shape<V1GenerateImageRequest> = {
  prompt: s.string(),
  model: s.optional(s.string()),
  negativePrompt: s.optional(s.string()),
  imageSize: s.optional(s.string()),
  width: s.optional(s.int()),
  height: s.optional(s.int()),
  seed: s.optional(s.int()),
  steps: s.optional(s.int()),
  outputFormat: s.optional(s.string()),
  imageUrl: s.optional(s.string()),
  imageUrls: s.optional(s.array(s.string())),
};

export const v1GenerateImageRequestInternalSchema: Schema<V1GenerateImageRequest> =
  s.object<V1GenerateImageRequest>(v1GenerateImageRequestProperties, { additionalProperties: s.json() });

export const v1GenerateImageRequestSchema: Schema<V1GenerateImageRequest> = s.lazySchema(() =>
  s.object<V1GenerateImageRequest>(
    {
      ...v1GenerateImageRequestProperties,
      imageUrl: s.optional(s.string().check(s.url())),
      imageUrls: s.optional(s.array(s.string().check(s.url()))),
    },
    { additionalProperties: s.json() },
  ),
);
