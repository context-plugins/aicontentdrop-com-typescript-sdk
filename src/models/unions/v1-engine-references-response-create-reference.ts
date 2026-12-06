import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";
import { referenceErrorSchema, type ReferenceError } from "../reference-error.js";

export type V1EngineReferencesResponseCreateReference = ReferenceError | Error;

export const v1EngineReferencesResponseCreateReferenceInternalSchema: Schema<V1EngineReferencesResponseCreateReference> =
  s.of<V1EngineReferencesResponseCreateReference>(
    s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => errorInternalSchema)]),
  );

export const v1EngineReferencesResponseCreateReferenceSchema: Schema<V1EngineReferencesResponseCreateReference> =
  s.lazySchema(() =>
    s.of<V1EngineReferencesResponseCreateReference>(
      s.union([s.lazy(() => referenceErrorSchema), s.lazy(() => errorSchema)]),
    ),
  );
