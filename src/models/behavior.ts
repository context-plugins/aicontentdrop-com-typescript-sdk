import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `queue` adds a step, `edit_brief` changes the brief and lays the board out again, `requeue` makes
 * an existing piece again.
 */
export const Behavior = {
  Queue: "queue",
  EditBrief: "edit_brief",
  Requeue: "requeue",
} as const;
export type Behavior = (typeof Behavior)[keyof typeof Behavior] | (string & {});

export const behaviorSchema: EnumSchema<Behavior> = s.enumOf<Behavior>(Behavior);
