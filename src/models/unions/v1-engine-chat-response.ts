import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { dropErrorInternalSchema, dropErrorSchema, type DropError } from "../drop-error.js";
import { errorInternalSchema, errorSchema, type Error } from "../error.js";

export type V1EngineChatResponse = DropError | Error;

export const v1EngineChatResponseInternalSchema: Schema<V1EngineChatResponse> = s.of<V1EngineChatResponse>(
  s.union([s.lazy(() => dropErrorInternalSchema), s.lazy(() => errorInternalSchema)]),
);

export const v1EngineChatResponseSchema: Schema<V1EngineChatResponse> = s.lazySchema(() =>
  s.of<V1EngineChatResponse>(s.union([s.lazy(() => dropErrorSchema), s.lazy(() => errorSchema)])),
);
