import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { proposalInternalSchema, proposalSchema, type Proposal } from "./proposal.js";

/**
 * Fields read from a pasted page, for a person to edit and then start a drop from. `brief` carries
 * only the fields that cleared their threshold; `confidence` carries a number for every field that
 * was judged, including the ones that did not clear.
 */
export type DropProposal = {
  proposal: Proposal;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropProposalProperties: s.Shape<DropProposal> = {
  proposal: proposalInternalSchema,
};

export const dropProposalInternalSchema: Schema<DropProposal> = s.object<DropProposal>(
  dropProposalProperties,
  { additionalProperties: s.json() },
);

export const dropProposalSchema: Schema<DropProposal> = s.lazySchema(() =>
  s.object<DropProposal>(
    {
      ...dropProposalProperties,
      proposal: proposalSchema,
    },
    { additionalProperties: s.json() },
  ),
);
