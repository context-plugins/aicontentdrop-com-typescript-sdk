import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";

export type V1EngineRunsProposeResponse = DropError | Error;

export const v1EngineRunsProposeResponseInternalSchema: Schema<V1EngineRunsProposeResponse> =
  s.of<V1EngineRunsProposeResponse>(
    s.union([s.lazy(() => dropErrorInternalSchema), s.lazy(() => errorInternalSchema)]),
  );

export const v1EngineRunsProposeResponseSchema: Schema<V1EngineRunsProposeResponse> = s.lazySchema(() =>
  s.of<V1EngineRunsProposeResponse>(s.union([s.lazy(() => dropErrorSchema), s.lazy(() => errorSchema)])),
);
