import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** One of the Director's notes: which direction the drop planned with, and why, in words. */
export type DropDirectorNote = {
  skill: string;
  why: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropDirectorNoteProperties: s.Shape<DropDirectorNote> = {
  skill: s.string(),
  why: s.string(),
};

export const dropDirectorNoteInternalSchema: Schema<DropDirectorNote> = s.object<DropDirectorNote>(
  dropDirectorNoteProperties,
  { additionalProperties: s.json() },
);

export const dropDirectorNoteSchema: Schema<DropDirectorNote> = s.lazySchema(() =>
  s.object<DropDirectorNote>(
    {
      ...dropDirectorNoteProperties,
      skill: s.string().check(s.maxLength(80)),
      why: s.string().check(s.maxLength(300)),
    },
    { additionalProperties: s.json() },
  ),
);
