import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { videoInternalSchema, videoSchema, type Video } from "./video.js";

export type V1VideosResponse = {
  count: number;
  videos: Video[];
  /** Whether another page exists */
  hasMore?: boolean;
  /** Pass as `cursor` to fetch the next page; null at the end */
  nextCursor?: string | null;
  /** Ready-made URL for the next page */
  nextUrl?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1VideosResponseProperties: s.Shape<V1VideosResponse> = {
  count: s.int(),
  videos: s.array(s.lazy(() => videoInternalSchema)),
  hasMore: s.optional(s.boolean()),
  nextCursor: s.optionalNullable(s.string()),
  nextUrl: s.optionalNullable(s.string()),
  _keysMap: {
    hasMore: "has_more",
    nextCursor: "next_cursor",
    nextUrl: "next_url",
  },
};

export const v1VideosResponseInternalSchema: Schema<V1VideosResponse> = s.object<V1VideosResponse>(
  v1VideosResponseProperties,
  { additionalProperties: s.json() },
);

export const v1VideosResponseSchema: Schema<V1VideosResponse> = s.lazySchema(() =>
  s.object<V1VideosResponse>(
    {
      ...v1VideosResponseProperties,
      videos: s.array(s.lazy(() => videoSchema)),
      nextUrl: s.optionalNullable(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
