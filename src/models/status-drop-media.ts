import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusDropMedia = {
  Ready: "ready",
  Pending: "pending",
  Failed: "failed",
} as const;
export type StatusDropMedia = (typeof StatusDropMedia)[keyof typeof StatusDropMedia] | (string & {});

export const statusDropMediaSchema: EnumSchema<StatusDropMedia> = s.enumOf<StatusDropMedia>(StatusDropMedia);
