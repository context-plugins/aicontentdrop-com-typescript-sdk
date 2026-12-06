import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `analyzing` while it is being read, `ready` once the words are in, `failed` when the reading did
 * not finish (`error_message` says why). A reading in the background reaches `ready` or `failed` by
 * itself.
 */
export const StatusReferenceRead = {
  Analyzing: "analyzing",
  Ready: "ready",
  Failed: "failed",
} as const;
export type StatusReferenceRead =
  | (typeof StatusReferenceRead)[keyof typeof StatusReferenceRead]
  | (string & {});

export const statusReferenceReadSchema: EnumSchema<StatusReferenceRead> =
  s.enumOf<StatusReferenceRead>(StatusReferenceRead);
