import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Cast = {
  /** A short handle for this person or character, the same in every shot. */
  key: string;
  role: string;
  /** How they look, in words. */
  look: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const castProperties: s.Shape<Cast> = {
  key: s.string(),
  role: s.string(),
  look: s.string(),
};

export const castInternalSchema: Schema<Cast> = s.object<Cast>(castProperties, {
  additionalProperties: s.json(),
});

export const castSchema: Schema<Cast> = s.lazySchema(() =>
  s.object<Cast>(
    {
      ...castProperties,
      key: s.string().check(s.maxLength(40)),
      role: s.string().check(s.maxLength(120)),
      look: s.string().check(s.maxLength(400)),
    },
    { additionalProperties: s.json() },
  ),
);
