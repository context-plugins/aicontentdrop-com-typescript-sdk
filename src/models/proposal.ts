import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { brandProposalSchema, type BrandProposal } from "./brand-proposal.js";
import { dropBriefInternalSchema, dropBriefSchema, type DropBrief } from "./drop-brief.js";

export type Proposal = {
  /** @default "url" */
  source?: "url";
  url: string;
  /**
   * What is being made, for what, how long, on which recipe. Every field is optional: a brief is
   * filled in as it is settled. `reference_class` and `reference_facts` are settings, not
   * questions: send the `facts` POST /v1/engine/analyze answered to skip the drop's own reading
   * step, which otherwise copies that reading, or waits for it while a long clip is still being
   * read; send a class to choose it yourself.
   */
  brief: DropBrief;
  /** Field name to a number between 0 and 1. */
  confidence: Record<string, number>;
  brand?: BrandProposal;
  /** The captured page on this application's own storage. */
  screenshotUrl?: string;
  /** One sentence when a field was dropped rather than proposed. */
  note?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const proposalProperties: s.Shape<Proposal> = {
  source: s.defaulted(s.literal("url"), "url"),
  url: s.string(),
  brief: dropBriefInternalSchema,
  confidence: s.record(s.string(), s.float64()),
  brand: s.optional(s.lazy(() => brandProposalSchema)),
  screenshotUrl: s.optional(s.string()),
  note: s.optional(s.string()),
  _keysMap: {
    screenshotUrl: "screenshot_url",
  },
};

export const proposalInternalSchema: Schema<Proposal> = s.object<Proposal>(proposalProperties, {
  additionalProperties: s.json(),
});

export const proposalSchema: Schema<Proposal> = s.lazySchema(() =>
  s.object<Proposal>(
    {
      ...proposalProperties,
      url: s.string().check(s.url()),
      brief: dropBriefSchema,
      screenshotUrl: s.optional(s.string().check(s.url())),
    },
    { additionalProperties: s.json() },
  ),
);
