import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Operation = {
  /** Your label for this operation, echoed in the result. Defaults to the array index. */
  id?: string;
  /** Only GET is accepted. @default "GET" */
  method?: "GET";
  /** A read path: /v1/models or /v1/models/{id}/cost, with an optional query string. */
  path: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const operationSchema: Schema<Operation> = s.object<Operation>(
  {
    id: s.optional(s.string()),
    method: s.defaulted(s.literal("GET"), "GET"),
    path: s.string(),
  },
  { additionalProperties: s.json() },
);
