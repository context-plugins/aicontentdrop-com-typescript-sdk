import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { basisSchema, type Basis } from "./basis.js";

/**
 * Who holds the rights to a reference, confirmed by the caller. Required for a video; an image may
 * carry it too.
 */
export type ReferenceRights = {
  /**
   * `own_work`: the caller made it. `licensed`: the caller holds a licence for it. `permission`:
   * the rights holder agreed to this use.
   */
  basis: Basis;
  /** Must be true: the caller confirms the basis. @default true */
  confirmed?: true;
};

export const referenceRightsSchema: Schema<ReferenceRights> = s.object<ReferenceRights>({
  basis: basisSchema,
  confirmed: s.defaulted(s.literal(true), true),
});
