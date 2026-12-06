import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Model = {
  /** Model ID to pass to the generation endpoints */
  id: string;
  name: string;
  /** Flat credit cost per generation */
  credits: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const modelSchema: Schema<Model> = s.object<Model>(
  {
    id: s.string(),
    name: s.string(),
    credits: s.float64(),
  },
  { additionalProperties: s.json() },
);
