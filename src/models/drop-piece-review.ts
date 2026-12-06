import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { offerInternalSchema, offerSchema, type Offer } from "./offer.js";
import { rubricInternalSchema, rubricSchema, type Rubric } from "./rubric.js";
import { verdictSchema, type Verdict } from "./verdict.js";

/**
 * How a finished piece was reviewed, in words: a 0-100 score, a verdict, the reasons and the notes.
 * It appears where `features.judge` on GET /v1/engine/lanes is on, once the piece has been looked
 * at. No model id appears here: `offer` names the alternative by its product label.
 */
export type DropPieceReview = {
  score: number;
  /**
   * `accept`: the piece stands. `retry`: a retry with one change to the prompt was proposed.
   * `switch`: a retry on another model was proposed. `accepted_with_notes`: a retry was wanted but
   * not proposed, so the piece stands and `offer` says what else to try. `unscored`: the piece was
   * not reviewed this time.
   */
  verdict: Verdict;
  reasons: string[];
  /** Each row scored 0 (fails), 1 (partly) or 2 (holds). */
  rubric?: Rubric;
  /** Director's notes for this piece. */
  notes?: string[];
  /** Only on a piece that is itself a retry: the step it made again. */
  retryOf?: string;
  /**
   * The retry step this review proposed, when it proposed one. It is an ordinary step in the drop's
   * `tasks`: it waits for POST /v1/engine/runs/{id}/approve with its own quote, and nothing is
   * charged unless it succeeds.
   */
  retryTaskId?: string;
  /**
   * Another model to try, named by its product label. When `retry_task_id` is set, approving that
   * step is taking the offer; otherwise the piece's `actions` list carries the matching action.
   */
  offer?: Offer;
  judgedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const dropPieceReviewProperties: s.Shape<DropPieceReview> = {
  score: s.int(),
  verdict: verdictSchema,
  reasons: s.array(s.string()),
  rubric: s.optional(s.lazy(() => rubricInternalSchema)),
  notes: s.optional(s.array(s.string())),
  retryOf: s.optional(s.string()),
  retryTaskId: s.optional(s.string()),
  offer: s.optional(s.lazy(() => offerInternalSchema)),
  judgedAt: s.dateTime(),
  _keysMap: {
    retryOf: "retry_of",
    retryTaskId: "retry_task_id",
    judgedAt: "judged_at",
  },
};

export const dropPieceReviewInternalSchema: Schema<DropPieceReview> = s.object<DropPieceReview>(
  dropPieceReviewProperties,
  { additionalProperties: s.json() },
);

export const dropPieceReviewSchema: Schema<DropPieceReview> = s.lazySchema(() =>
  s.object<DropPieceReview>(
    {
      ...dropPieceReviewProperties,
      score: s.int().check(s.gte(0), s.lte(100)),
      reasons: s.array(s.string().check(s.maxLength(240))).check(s.maxLength(6)),
      rubric: s.optional(s.lazy(() => rubricSchema)),
      notes: s.optional(s.array(s.string().check(s.maxLength(300))).check(s.maxLength(12))),
      offer: s.optional(s.lazy(() => offerSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
