import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";

export type V1EngineRunsResponse = DropError | Error;

export const v1EngineRunsResponseInternalSchema: Schema<V1EngineRunsResponse> = s.of<V1EngineRunsResponse>(
  s.union([s.lazy(() => dropErrorInternalSchema), s.lazy(() => errorInternalSchema)]),
);

export const v1EngineRunsResponseSchema: Schema<V1EngineRunsResponse> = s.lazySchema(() =>
  s.of<V1EngineRunsResponse>(s.union([s.lazy(() => dropErrorSchema), s.lazy(() => errorSchema)])),
);
