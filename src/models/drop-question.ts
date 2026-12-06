import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * One short question the drop needs answered before it can plan. Answer with POST
 * /v1/engine/runs/{id}/answer, keyed by `id`.
 */
export type DropQuestion = {
  id: string;
  question: string;
  options?: string[];
  allowFreeText?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropQuestionSchema: Schema<DropQuestion> = s.object<DropQuestion>(
  {
    id: s.string(),
    question: s.string(),
    options: s.optional(s.array(s.string())),
    allowFreeText: s.optional(s.boolean()),
    _keysMap: {
      allowFreeText: "allow_free_text",
    },
  },
  { additionalProperties: s.json() },
);
