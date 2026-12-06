import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Only on `insufficient_scope`: the engine's own code for the same refusal. */
export const CodeInsufficientscope = {
  InsufficientScope: "INSUFFICIENT_SCOPE",
} as const;
export type CodeInsufficientscope =
  | (typeof CodeInsufficientscope)[keyof typeof CodeInsufficientscope]
  | (string & {});

export const codeInsufficientscopeSchema: EnumSchema<CodeInsufficientscope> =
  s.enumOf<CodeInsufficientscope>(CodeInsufficientscope);
