import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SourceDropToolGroup = {
  url: string;
  title?: string;
  /** This site's own copy of the page as it was read. Absent when the page was blocked. */
  captureUrl?: string;
  readAt?: Date;
  /** A login wall or an error page: nothing of it was kept. */
  blocked?: boolean;
  /** Which source the page belongs to, by its public name. */
  label: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sourceDropToolGroupProperties: s.Shape<SourceDropToolGroup> = {
  url: s.string(),
  title: s.optional(s.string()),
  captureUrl: s.optional(s.string()),
  readAt: s.optional(s.dateTime()),
  blocked: s.optional(s.boolean()),
  label: s.string(),
  _keysMap: {
    captureUrl: "capture_url",
    readAt: "read_at",
  },
};

export const sourceDropToolGroupInternalSchema: Schema<SourceDropToolGroup> = s.object<SourceDropToolGroup>(
  sourceDropToolGroupProperties,
  { additionalProperties: s.json() },
);

export const sourceDropToolGroupSchema: Schema<SourceDropToolGroup> = s.lazySchema(() =>
  s.object<SourceDropToolGroup>(
    {
      ...sourceDropToolGroupProperties,
      url: s.string().check(s.url()),
      captureUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
