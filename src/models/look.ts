import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The visual style. */
export type Look = {
  /** The style in a phrase. */
  register: string;
  palette?: string[];
  notes?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const lookProperties: s.Shape<Look> = {
  register: s.string(),
  palette: s.optional(s.array(s.string())),
  notes: s.optional(s.string()),
};

export const lookInternalSchema: Schema<Look> = s.object<Look>(lookProperties, {
  additionalProperties: s.json(),
});

export const lookSchema: Schema<Look> = s.lazySchema(() =>
  s.object<Look>(
    {
      ...lookProperties,
      register: s.string().check(s.maxLength(300)),
      palette: s.optional(s.array(s.string().check(s.maxLength(40))).check(s.maxLength(12))),
      notes: s.optional(s.string().check(s.maxLength(400))),
    },
    { additionalProperties: s.json() },
  ),
);
