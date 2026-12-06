import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `own_work`: the caller made it. `licensed`: the caller holds a licence for it. `permission`: the
 * rights holder agreed to this use.
 */
export const Basis = {
  OwnWork: "own_work",
  Licensed: "licensed",
  Permission: "permission",
} as const;
export type Basis = (typeof Basis)[keyof typeof Basis] | (string & {});

export const basisSchema: EnumSchema<Basis> = s.enumOf<Basis>(Basis);
