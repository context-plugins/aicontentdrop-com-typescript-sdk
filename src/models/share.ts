import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Share = {
  /**
   * 43 characters of base64url randomness. The token is the only authorisation on the public page.
   */
  token: string;
  /** Path on this site, so the caller composes the origin it is already on. */
  path: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const shareSchema: Schema<Share> = s.object<Share>(
  {
    token: s.string(),
    path: s.string(),
  },
  { additionalProperties: s.json() },
);
