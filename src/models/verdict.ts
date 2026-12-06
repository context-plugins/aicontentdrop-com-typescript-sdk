import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `accept`: the piece stands. `retry`: a retry with one change to the prompt was proposed.
 * `switch`: a retry on another model was proposed. `accepted_with_notes`: a retry was wanted but
 * not proposed, so the piece stands and `offer` says what else to try. `unscored`: the piece was
 * not reviewed this time.
 */
export const Verdict = {
  Accept: "accept",
  Retry: "retry",
  Switch: "switch",
  AcceptedWithNotes: "accepted_with_notes",
  Unscored: "unscored",
} as const;
export type Verdict = (typeof Verdict)[keyof typeof Verdict] | (string & {});

export const verdictSchema: EnumSchema<Verdict> = s.enumOf<Verdict>(Verdict);
