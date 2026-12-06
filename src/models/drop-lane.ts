import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { idSchema, type Id } from "./id.js";

/** One recipe a drop can follow, as this account may use it today. */
export type DropLane = {
  id: Id;
  /** The recipe's name as a person reads it. */
  label: string;
  /** Whether this account may use it today. */
  open: boolean;
  /** Why not, when `open` is false. */
  reason?: string;
  /** The running times it serves, in seconds. */
  durations: number[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropLaneSchema: Schema<DropLane> = s.object<DropLane>(
  {
    id: idSchema,
    label: s.string(),
    open: s.boolean(),
    reason: s.optional(s.string()),
    durations: s.array(s.int()),
  },
  { additionalProperties: s.json() },
);
