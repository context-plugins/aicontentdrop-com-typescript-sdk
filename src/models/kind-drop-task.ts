import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const KindDropTask = {
  ResearchAds: "research.ads",
  ResearchDecode: "research.decode",
  ConceptAngles: "concept.angles",
  PlanStoryboard: "plan.storyboard",
  PlanBoard: "plan.board",
  ProduceVideo: "produce.video",
  ProduceImage: "produce.image",
  ProduceAd: "produce.ad",
  ProduceUgc: "produce.ugc",
  ProduceAvatar: "produce.avatar",
  AssembleTimeline: "assemble.timeline",
  DistributeSchedule: "distribute.schedule",
  ProduceDrama: "produce.drama",
  AnalyzeReference: "analyze.reference",
  PlanShotlist: "plan.shotlist",
  ProduceRecreate: "produce.recreate",
} as const;
export type KindDropTask = (typeof KindDropTask)[keyof typeof KindDropTask] | (string & {});

export const kindDropTaskSchema: EnumSchema<KindDropTask> = s.enumOf<KindDropTask>(KindDropTask);
