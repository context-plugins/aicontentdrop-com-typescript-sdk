import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The machine-readable reason. */
export const CodeBriefunsupported = {
  InvalidRequest: "INVALID_REQUEST",
  BriefUnsupported: "BRIEF_UNSUPPORTED",
  NotFound: "NOT_FOUND",
  RunBusy: "RUN_BUSY",
  RunFinished: "RUN_FINISHED",
  TaskNotAwaitingApproval: "TASK_NOT_AWAITING_APPROVAL",
  QuoteMismatch: "QUOTE_MISMATCH",
  QuoteUnknown: "QUOTE_UNKNOWN",
  QuoteExpired: "QUOTE_EXPIRED",
  RevisionConflict: "REVISION_CONFLICT",
  EngineUnavailable: "ENGINE_UNAVAILABLE",
  TurnFailed: "TURN_FAILED",
  InternalError: "INTERNAL_ERROR",
  InvalidUrl: "INVALID_URL",
  RateLimited: "RATE_LIMITED",
  UnreadablePage: "UNREADABLE_PAGE",
  Unavailable: "UNAVAILABLE",
  NoBrief: "NO_BRIEF",
  ActionUnavailable: "ACTION_UNAVAILABLE",
  ArtifactNotFound: "ARTIFACT_NOT_FOUND",
  RunStopped: "RUN_STOPPED",
  InsufficientScope: "INSUFFICIENT_SCOPE",
  RunLimitRequired: "RUN_LIMIT_REQUIRED",
  PlanRequired: "PLAN_REQUIRED",
  DailyLimit: "DAILY_LIMIT",
  SandboxUnsupported: "SANDBOX_UNSUPPORTED",
  CanvasNotFound: "CANVAS_NOT_FOUND",
  EpisodeInProgress: "EPISODE_IN_PROGRESS",
  RecreationInProgress: "RECREATION_IN_PROGRESS",
  KeptPriceLapsed: "KEPT_PRICE_LAPSED",
  StopBusy: "STOP_BUSY",
} as const;
export type CodeBriefunsupported =
  | (typeof CodeBriefunsupported)[keyof typeof CodeBriefunsupported]
  | (string & {});

export const codeBriefunsupportedSchema: EnumSchema<CodeBriefunsupported> =
  s.enumOf<CodeBriefunsupported>(CodeBriefunsupported);
