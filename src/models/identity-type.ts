import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const IdentityType = {
  Anonymous: "anonymous",
} as const;
export type IdentityType = (typeof IdentityType)[keyof typeof IdentityType] | (string & {});

export const identityTypeSchema: EnumSchema<IdentityType> = s.enumOf<IdentityType>(IdentityType);
