import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The board this drop builds on, with its link. */
export type DropBoardArtifact = {
  id: string;
  createdAt?: Date;
  name: string;
  cardCount: number;
  link: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropBoardArtifactSchema: Schema<DropBoardArtifact> = s.object<DropBoardArtifact>(
  {
    id: s.string(),
    createdAt: s.optional(s.dateTime()),
    name: s.string(),
    cardCount: s.int(),
    link: s.string(),
    _keysMap: {
      createdAt: "created_at",
      cardCount: "card_count",
    },
  },
  { additionalProperties: s.json() },
);
