import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";

/**
 * Where the material comes from. `upload` carries its url (for a reference read by POST
 * /v1/engine/analyze, the `reference_url` it answered) and `template` its template id; a reference
 * missing either is not one.
 */
export type Reference = {
  kind: Kind;
  url?: string;
  templateId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceProperties: s.Shape<Reference> = {
  kind: kindSchema,
  url: s.optional(s.string()),
  templateId: s.optional(s.string()),
  _keysMap: {
    templateId: "template_id",
  },
};

export const referenceInternalSchema: Schema<Reference> = s.object<Reference>(referenceProperties, {
  additionalProperties: s.json(),
});

export const referenceSchema: Schema<Reference> = s.lazySchema(() =>
  s.object<Reference>(
    {
      ...referenceProperties,
      url: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
