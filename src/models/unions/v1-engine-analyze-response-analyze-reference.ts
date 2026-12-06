import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";
import { referenceErrorSchema, type ReferenceError } from "../reference-error.js";

export type V1EngineAnalyzeResponseAnalyzeReference = ReferenceError | Error;

export const v1EngineAnalyzeResponseAnalyzeReferenceInternalSchema: Schema<V1EngineAnalyzeResponseAnalyzeReference> =
  s.of<V1EngineAnalyzeResponseAnalyzeReference>(
    s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => errorInternalSchema)]),
  );

export const v1EngineAnalyzeResponseAnalyzeReferenceSchema: Schema<V1EngineAnalyzeResponseAnalyzeReference> =
  s.lazySchema(() =>
    s.of<V1EngineAnalyzeResponseAnalyzeReference>(
      s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => errorSchema)]),
    ),
  );
