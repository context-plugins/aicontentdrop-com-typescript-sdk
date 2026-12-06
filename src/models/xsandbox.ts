import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XSandbox = {
  True: "true",
  _1: "1",
} as const;
export type XSandbox = (typeof XSandbox)[keyof typeof XSandbox] | (string & {});

export const xSandboxSchema: EnumSchema<XSandbox> = s.enumOf<XSandbox>(XSandbox);
