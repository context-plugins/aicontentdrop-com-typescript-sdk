import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusDropToolGroup = {
  Running: "running",
  Complete: "complete",
  Failed: "failed",
} as const;
export type StatusDropToolGroup =
  | (typeof StatusDropToolGroup)[keyof typeof StatusDropToolGroup]
  | (string & {});

export const statusDropToolGroupSchema: EnumSchema<StatusDropToolGroup> =
  s.enumOf<StatusDropToolGroup>(StatusDropToolGroup);
