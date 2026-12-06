import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dropToolGroupInternalSchema, dropToolGroupSchema, type DropToolGroup } from "./drop-tool-group.js";
import { roleSchema, type Role } from "./role.js";

/**
 * One line of the drop's transcript. `trace` carries the narration groups recorded against that
 * line.
 */
export type DropMessage = {
  id: string;
  runId: string;
  role: Role;
  content: string;
  trace?: DropToolGroup[];
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropMessageProperties: s.Shape<DropMessage> = {
  id: s.string(),
  runId: s.string(),
  role: roleSchema,
  content: s.string(),
  trace: s.optional(s.array(s.lazy(() => dropToolGroupInternalSchema))),
  createdAt: s.dateTime(),
};

export const dropMessageInternalSchema: Schema<DropMessage> = s.object<DropMessage>(dropMessageProperties, {
  additionalProperties: s.json(),
});

export const dropMessageSchema: Schema<DropMessage> = s.lazySchema(() =>
  s.object<DropMessage>(
    {
      ...dropMessageProperties,
      trace: s.optional(s.array(s.lazy(() => dropToolGroupSchema))),
    },
    { additionalProperties: s.json() },
  ),
);
