import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusDropTask = {
  Queued: "queued",
  Leased: "leased",
  Running: "running",
  WaitingApproval: "waiting_approval",
  Succeeded: "succeeded",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type StatusDropTask = (typeof StatusDropTask)[keyof typeof StatusDropTask] | (string & {});

export const statusDropTaskSchema: EnumSchema<StatusDropTask> = s.enumOf<StatusDropTask>(StatusDropTask);
