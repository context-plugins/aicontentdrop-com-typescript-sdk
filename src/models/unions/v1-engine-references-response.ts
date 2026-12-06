import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { referenceErrorSchema, type ReferenceError } from "../reference-error.js";

export type V1EngineReferencesResponse = ReferenceError | DropError;

export const v1EngineReferencesResponseInternalSchema: Schema<V1EngineReferencesResponse> =
  s.of<V1EngineReferencesResponse>(
    s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => dropErrorInternalSchema)]),
  );

export const v1EngineReferencesResponseSchema: Schema<V1EngineReferencesResponse> = s.lazySchema(() =>
  s.of<V1EngineReferencesResponse>(
    s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => dropErrorSchema)]),
  ),
);
