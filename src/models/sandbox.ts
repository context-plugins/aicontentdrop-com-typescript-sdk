import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Sandbox = {
  True: "true",
} as const;
export type Sandbox = (typeof Sandbox)[keyof typeof Sandbox] | (string & {});

export const sandboxSchema: EnumSchema<Sandbox> = s.enumOf<Sandbox>(Sandbox);
