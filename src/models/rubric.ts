import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Each row scored 0 (fails), 1 (partly) or 2 (holds). */
export type Rubric = {
  /** The cast looks as planned, and the same from frame to frame. */
  identity?: number;
  /** The visual style and palette hold. */
  look?: number;
  /** The planned action can be read. */
  readableAction?: number;
  /** No warping, flicker or melted detail. */
  stability?: number;
  /** Cuts and timing fall where the plan says. */
  cutsLand?: number;
  /** How much of the running time is usable as it is. */
  usableSeconds?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const rubricProperties: s.Shape<Rubric> = {
  identity: s.optional(s.int()),
  look: s.optional(s.int()),
  readableAction: s.optional(s.int()),
  stability: s.optional(s.int()),
  cutsLand: s.optional(s.int()),
  usableSeconds: s.optional(s.int()),
};

export const rubricInternalSchema: Schema<Rubric> = s.object<Rubric>(rubricProperties, {
  additionalProperties: s.json(),
});

export const rubricSchema: Schema<Rubric> = s.lazySchema(() =>
  s.object<Rubric>(
    {
      ...rubricProperties,
      identity: s.optional(s.int().check(s.gte(0), s.lte(2))),
      look: s.optional(s.int().check(s.gte(0), s.lte(2))),
      readableAction: s.optional(s.int().check(s.gte(0), s.lte(2))),
      stability: s.optional(s.int().check(s.gte(0), s.lte(2))),
      cutsLand: s.optional(s.int().check(s.gte(0), s.lte(2))),
      usableSeconds: s.optional(s.int().check(s.gte(0), s.lte(2))),
    },
    { additionalProperties: s.json() },
  ),
);
