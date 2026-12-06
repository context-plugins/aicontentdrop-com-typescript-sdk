import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One shot as a person reads it: its place, kind, length, caption and spoken line. */
export type DropStoryboardShot = {
  index?: number;
  type?: string;
  durationSeconds?: number;
  caption?: string;
  voiceLine?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropStoryboardShotSchema: Schema<DropStoryboardShot> = s.object<DropStoryboardShot>(
  {
    index: s.optional(s.int()),
    type: s.optional(s.string()),
    durationSeconds: s.optional(s.float64()),
    caption: s.optional(s.string()),
    voiceLine: s.optional(s.string()),
    _keysMap: {
      durationSeconds: "duration_seconds",
      voiceLine: "voice_line",
    },
  },
  { additionalProperties: s.json() },
);
