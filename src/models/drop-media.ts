import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusDropMediaSchema, type StatusDropMedia } from "./status-drop-media.js";

/** Whether a piece of media is ready to show. `url` is present only while `status` is `ready`. */
export type DropMedia = {
  status: StatusDropMedia;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropMediaSchema: Schema<DropMedia> = s.object<DropMedia>(
  {
    status: statusDropMediaSchema,
  },
  { additionalProperties: s.json() },
);
