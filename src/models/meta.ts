import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseTypeSchema, type ResponseType } from "./response-type.js";

export type Meta = {
  /** Which answer set the query was routed to */
  responseType: ResponseType;
  /** NLWeb contract version */
  version: string;
  site?: string;
  protocol?: string;
  documentation?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const metaProperties: s.Shape<Meta> = {
  responseType: responseTypeSchema,
  version: s.string(),
  site: s.optional(s.string()),
  protocol: s.optional(s.string()),
  documentation: s.optional(s.string()),
  _keysMap: {
    responseType: "response_type",
  },
};

export const metaInternalSchema: Schema<Meta> = s.object<Meta>(metaProperties, {
  additionalProperties: s.json(),
});

export const metaSchema: Schema<Meta> = s.lazySchema(() =>
  s.object<Meta>(
    {
      ...metaProperties,
      documentation: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
