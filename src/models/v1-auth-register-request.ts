import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type V1AuthRegisterRequest = {
  /** The HUMAN's email address. They must be able to open it. */
  email: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1AuthRegisterRequestProperties: s.Shape<V1AuthRegisterRequest> = {
  email: s.string(),
};

export const v1AuthRegisterRequestInternalSchema: Schema<V1AuthRegisterRequest> =
  s.object<V1AuthRegisterRequest>(v1AuthRegisterRequestProperties, { additionalProperties: s.json() });

export const v1AuthRegisterRequestSchema: Schema<V1AuthRegisterRequest> = s.lazySchema(() =>
  s.object<V1AuthRegisterRequest>(
    {
      ...v1AuthRegisterRequestProperties,
      email: s.string().check(s.email()),
    },
    { additionalProperties: s.json() },
  ),
);
