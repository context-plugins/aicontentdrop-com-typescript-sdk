import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Video = {
  id: string;
  /** generating | completed | failed | timeout */
  status: string;
  title?: string | null;
  model?: string | null;
  prompt?: string | null;
  duration?: number | null;
  aspectRatio?: string | null;
  creditsUsed?: number;
  /** Populated when status is completed */
  videoUrl?: string | null;
  thumbnailUrl?: string | null;
  /** Populated when status is failed */
  errorMessage?: string | null;
  createdAt?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const videoProperties: s.Shape<Video> = {
  id: s.string(),
  status: s.string(),
  title: s.optionalNullable(s.string()),
  model: s.optionalNullable(s.string()),
  prompt: s.optionalNullable(s.string()),
  duration: s.optionalNullable(s.float64()),
  aspectRatio: s.optionalNullable(s.string()),
  creditsUsed: s.optional(s.float64()),
  videoUrl: s.optionalNullable(s.string()),
  thumbnailUrl: s.optionalNullable(s.string()),
  errorMessage: s.optionalNullable(s.string()),
  createdAt: s.optionalNullable(s.dateTime()),
  _keysMap: {
    aspectRatio: "aspect_ratio",
    creditsUsed: "credits_used",
    videoUrl: "video_url",
    thumbnailUrl: "thumbnail_url",
    errorMessage: "error_message",
    createdAt: "created_at",
  },
};

export const videoInternalSchema: Schema<Video> = s.object<Video>(videoProperties, {
  additionalProperties: s.json(),
});

export const videoSchema: Schema<Video> = s.lazySchema(() =>
  s.object<Video>(
    {
      ...videoProperties,
      videoUrl: s.optionalNullable(s.string().check(s.url())),
      thumbnailUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
