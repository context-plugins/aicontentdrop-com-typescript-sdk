import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type OutputDropTask = {
  recreateId: string;
  adopted: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputDropTaskSchema: Schema<OutputDropTask> = s.object<OutputDropTask>(
  {
    recreateId: s.string(),
    adopted: s.boolean(),
    _keysMap: {
      recreateId: "recreate_id",
    },
  },
  { additionalProperties: s.json() },
);
