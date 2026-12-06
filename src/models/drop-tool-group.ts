import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { liveSchema, type Live } from "./live.js";
import {
  sourceDropToolGroupInternalSchema,
  sourceDropToolGroupSchema,
  type SourceDropToolGroup,
} from "./source-drop-tool-group.js";
import { statusDropToolGroupSchema, type StatusDropToolGroup } from "./status-drop-tool-group.js";
import { tileSchema, type Tile } from "./tile.js";

/**
 * The drop's own narration of one piece of work: `labels` is [present tense, past tense], `unit`
 * and `count` say what was counted. Every capability narrates in this one shape.
 */
export type DropToolGroup = {
  groupKey: string;
  labels: string[];
  unit: string;
  status: StatusDropToolGroup;
  count?: number;
  query?: string;
  stage?: string;
  progress?: number;
  tiles?: Tile[];
  /**
   * While a research step reads its source pages live: the path of this site's own frames route for
   * that view. Null once the reading is over.
   */
  live?: Live | null;
  /** The public source pages the step opened, https only. */
  sources?: SourceDropToolGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropToolGroupProperties: s.Shape<DropToolGroup> = {
  groupKey: s.string(),
  labels: s.array(s.string()),
  unit: s.string(),
  status: statusDropToolGroupSchema,
  count: s.optional(s.float64()),
  query: s.optional(s.string()),
  stage: s.optional(s.string()),
  progress: s.optional(s.float64()),
  tiles: s.optional(s.array(s.lazy(() => tileSchema))),
  live: s.optionalNullable(s.lazy(() => liveSchema)),
  sources: s.optional(s.array(s.lazy(() => sourceDropToolGroupInternalSchema))),
  _keysMap: {
    groupKey: "group_key",
  },
};

export const dropToolGroupInternalSchema: Schema<DropToolGroup> = s.object<DropToolGroup>(
  dropToolGroupProperties,
  { additionalProperties: s.json() },
);

export const dropToolGroupSchema: Schema<DropToolGroup> = s.lazySchema(() =>
  s.object<DropToolGroup>(
    {
      ...dropToolGroupProperties,
      labels: s.array(s.string()).check(s.minLength(2), s.maxLength(2)),
      sources: s.optional(s.array(s.lazy(() => sourceDropToolGroupSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
