import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ImageRef = {
  url: string;
  /** e.g. reference_image, first_frame, last_frame */
  role?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const imageRefProperties: s.Shape<ImageRef> = {
  url: s.string(),
  role: s.optional(s.string()),
};

export const imageRefInternalSchema: Schema<ImageRef> = s.object<ImageRef>(imageRefProperties, {
  additionalProperties: s.json(),
});

export const imageRefSchema: Schema<ImageRef> = s.lazySchema(() =>
  s.object<ImageRef>(
    {
      ...imageRefProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
