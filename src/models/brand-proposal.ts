import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrandProposal = {
  name?: string;
  valueProps?: string[];
  cta?: string;
  tone?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const brandProposalSchema: Schema<BrandProposal> = s.object<BrandProposal>(
  {
    name: s.optional(s.string()),
    valueProps: s.optional(s.array(s.string())),
    cta: s.optional(s.string()),
    tone: s.optional(s.string()),
    _keysMap: {
      valueProps: "value_props",
    },
  },
  { additionalProperties: s.json() },
);
