import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { outputDropTaskSchema, type OutputDropTask } from "../output-drop-task.js";
import { outputSchema, type Output } from "../output.js";

/**
 * Only on an episode step (`produce.drama`) or a recreation step (`analyze.reference`,
 * `plan.shotlist`, `produce.recreate`): which project or recreation it works on, and whether the
 * step adopted one it found. No other step carries an output.
 */
export type OutputDropTaskOneOf = Output | OutputDropTask;

export const outputDropTaskOneOfSchema: Schema<OutputDropTaskOneOf> = s.of<OutputDropTaskOneOf>(
  s.union([s.lazy(() => outputSchema), s.lazy(() => outputDropTaskSchema)]),
);
