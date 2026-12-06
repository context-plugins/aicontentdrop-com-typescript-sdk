import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status = {
  Idle: "idle",
  Running: "running",
  WaitingInput: "waiting_input",
  WaitingApproval: "waiting_approval",
  Failed: "failed",
  Done: "done",
  Cancelled: "cancelled",
} as const;
export type Status = (typeof Status)[keyof typeof Status] | (string & {});

export const statusSchema: EnumSchema<Status> = s.enumOf<Status>(Status);
