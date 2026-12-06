import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  bucketV1EngineRunsActionsRequestSchema,
  type BucketV1EngineRunsActionsRequest,
} from "./bucket-v1-engine-runs-actions-request.js";

export type V1EngineRunsActionsRequest = {
  /** The id of the artifact the action is for. */
  artifactId: string;
  /**
   * Which kind of artifact it is. Optional; it settles which one is meant when two kinds share an
   * id.
   */
  bucket?: BucketV1EngineRunsActionsRequest;
  /**
   * Optional. When given it must be the drop's current revision; without it a busy drop is read
   * again and the action retried.
   */
  revision?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const v1EngineRunsActionsRequestProperties: s.Shape<V1EngineRunsActionsRequest> = {
  artifactId: s.string(),
  bucket: s.optional(s.lazy(() => bucketV1EngineRunsActionsRequestSchema)),
  revision: s.optional(s.int()),
  _keysMap: {
    artifactId: "artifact_id",
  },
};

export const v1EngineRunsActionsRequestInternalSchema: Schema<V1EngineRunsActionsRequest> =
  s.object<V1EngineRunsActionsRequest>(v1EngineRunsActionsRequestProperties, {
    additionalProperties: s.json(),
  });

export const v1EngineRunsActionsRequestSchema: Schema<V1EngineRunsActionsRequest> = s.lazySchema(() =>
  s.object<V1EngineRunsActionsRequest>(
    {
      ...v1EngineRunsActionsRequestProperties,
      artifactId: s.string().check(s.minLength(1), s.maxLength(200)),
      revision: s.optional(s.int().check(s.gte(0))),
    },
    { additionalProperties: s.json() },
  ),
);
