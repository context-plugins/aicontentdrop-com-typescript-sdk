import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Output = {
  projectId: string;
  episodeId: string;
  jobId: string;
  adopted: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const outputSchema: Schema<Output> = s.object<Output>(
  {
    projectId: s.string(),
    episodeId: s.string(),
    jobId: s.string(),
    adopted: s.boolean(),
    _keysMap: {
      projectId: "project_id",
      episodeId: "episode_id",
      jobId: "job_id",
    },
  },
  { additionalProperties: s.json() },
);
