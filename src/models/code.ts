import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Stable machine-readable code. Branch on this, never on the message text. */
export const Code = {
  InvalidRequest: "invalid_request",
  InvalidJson: "invalid_json",
  PayloadTooLarge: "payload_too_large",
  Unauthorized: "unauthorized",
  Unauthenticated: "unauthenticated",
  InvalidClient: "invalid_client",
  Forbidden: "forbidden",
  NotFound: "not_found",
  UnknownEndpoint: "unknown_endpoint",
  UnknownModel: "unknown_model",
  MethodNotAllowed: "method_not_allowed",
  UnsupportedOperation: "unsupported_operation",
  UnsupportedIdentityType: "unsupported_identity_type",
  MissingQuery: "missing_query",
  IdempotencyConflict: "idempotency_conflict",
  InsufficientCredits: "insufficient_credits",
  SafetyRejected: "safety_rejected",
  RateLimited: "rate_limited",
  QueryTooLarge: "query_too_large",
  OperationFailed: "operation_failed",
  ProviderError: "provider_error",
  InternalError: "internal_error",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
