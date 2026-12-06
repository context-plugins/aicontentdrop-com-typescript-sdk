import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Which kind of artifact it is. Optional; it settles which one is meant when two kinds share an id.
 */
export const BucketV1EngineRunsActionsRequest = {
  Research: "research",
  Concepts: "concepts",
  Storyboards: "storyboards",
  Images: "images",
  Videos: "videos",
  Ads: "ads",
} as const;
export type BucketV1EngineRunsActionsRequest =
  | (typeof BucketV1EngineRunsActionsRequest)[keyof typeof BucketV1EngineRunsActionsRequest]
  | (string & {});

export const bucketV1EngineRunsActionsRequestSchema: EnumSchema<BucketV1EngineRunsActionsRequest> =
  s.enumOf<BucketV1EngineRunsActionsRequest>(BucketV1EngineRunsActionsRequest);
