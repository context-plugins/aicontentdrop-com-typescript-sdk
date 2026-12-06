import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";

export type DropNotFound = DropError | Error;

export const dropNotFoundInternalSchema: Schema<DropNotFound> = s.of<DropNotFound>(
  s.union([s.lazy(() => dropErrorInternalSchema), s.lazy(() => errorInternalSchema)]),
);

export const dropNotFoundSchema: Schema<DropNotFound> = s.lazySchema(() =>
  s.of<DropNotFound>(s.union([s.lazy(() => dropErrorSchema), s.lazy(() => errorSchema)])),
);
