import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const ErrorVisionUnavailable = {
  VisionUnavailable: "vision_unavailable",
  AnalysisCap: "analysis_cap",
  RightsRequired: "rights_required",
  BadRequest: "bad_request",
  BadUpload: "bad_upload",
  BadUrl: "bad_url",
  FetchFailed: "fetch_failed",
  ReferenceUnreadable: "reference_unreadable",
  TooLarge: "too_large",
  UnsupportedType: "unsupported_type",
  ReferenceStorageUnavailable: "reference_storage_unavailable",
  ReferenceBusy: "reference_busy",
  InsufficientScope: "insufficient_scope",
  UploadTimeout: "upload_timeout",
} as const;
export type ErrorVisionUnavailable =
  | (typeof ErrorVisionUnavailable)[keyof typeof ErrorVisionUnavailable]
  | (string & {});

export const errorVisionUnavailableSchema: EnumSchema<ErrorVisionUnavailable> =
  s.enumOf<ErrorVisionUnavailable>(ErrorVisionUnavailable);
