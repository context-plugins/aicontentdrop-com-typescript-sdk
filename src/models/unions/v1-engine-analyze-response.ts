import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { referenceErrorSchema, type ReferenceError } from "../reference-error.js";

export type V1EngineAnalyzeResponse = ReferenceError | DropError;

export const v1EngineAnalyzeResponseInternalSchema: Schema<V1EngineAnalyzeResponse> =
  s.of<V1EngineAnalyzeResponse>(
    s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => dropErrorInternalSchema)]),
  );

export const v1EngineAnalyzeResponseSchema: Schema<V1EngineAnalyzeResponse> = s.lazySchema(() =>
  s.of<V1EngineAnalyzeResponse>(s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => dropErrorSchema)])),
);
