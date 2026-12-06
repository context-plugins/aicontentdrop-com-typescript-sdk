export { AicontentdropComClient } from "./client.js";
export type { ClientOptions } from "./client-options.js";

export type { SecretProvider } from "./core/auth/credentials.js";

export { Account } from "./resources/account.js";
export { Authentication } from "./resources/authentication.js";
export { Batch } from "./resources/batch.js";
export { Discovery } from "./resources/discovery.js";
export { Drops } from "./resources/drops.js";
export { Generation } from "./resources/generation.js";
export { Models } from "./resources/models.js";

export { accessSchema, type Access } from "./models/access.js";
export { Actor, actorSchema } from "./models/actor.js";
export {
  agentAuthClaimRequestSchema,
  type AgentAuthClaimRequest,
} from "./models/agent-auth-claim-request.js";
export {
  agentAuthRegisterRequestSchema,
  type AgentAuthRegisterRequest,
} from "./models/agent-auth-register-request.js";
export {
  agentAuthRevokeRequestSchema,
  type AgentAuthRevokeRequest,
} from "./models/agent-auth-revoke-request.js";
export {
  agentAuthRevokeResponseSchema,
  type AgentAuthRevokeResponse,
} from "./models/agent-auth-revoke-response.js";
export { agentRegistrationSchema, type AgentRegistration } from "./models/agent-registration.js";
export { agentSkillSchema, type AgentSkill } from "./models/agent-skill.js";
export { agentSkillsIndexSchema, type AgentSkillsIndex } from "./models/agent-skills-index.js";
export { agentTokenClaimSchema, type AgentTokenClaim } from "./models/agent-token-claim.js";
export { apiKeySchema, type ApiKey } from "./models/api-key.js";
export { ApprovalMode, approvalModeSchema } from "./models/approval-mode.js";
export {
  ApprovalModeV1EngineChatRequest,
  approvalModeV1EngineChatRequestSchema,
} from "./models/approval-mode-v1-engine-chat-request.js";
export {
  ApprovalModeV1EngineRunsRequest,
  approvalModeV1EngineRunsRequestSchema,
} from "./models/approval-mode-v1-engine-runs-request.js";
export {
  ApprovalModeV1EngineRunsRequestUpdateDrop,
  approvalModeV1EngineRunsRequestUpdateDropSchema,
} from "./models/approval-mode-v1-engine-runs-request-update-drop.js";
export { ApprovedBy, approvedBySchema } from "./models/approved-by.js";
export { askRequestSchema, type AskRequest } from "./models/ask-request.js";
export { askResponseSchema, type AskResponse } from "./models/ask-response.js";
export { Basis, basisSchema } from "./models/basis.js";
export { BeatTag, beatTagSchema } from "./models/beat-tag.js";
export { Behavior, behaviorSchema } from "./models/behavior.js";
export { brandSchema, type Brand } from "./models/brand.js";
export { brandProposalSchema, type BrandProposal } from "./models/brand-proposal.js";
export { Bucket, bucketSchema } from "./models/bucket.js";
export {
  BucketV1EngineRunsActionsRequest,
  bucketV1EngineRunsActionsRequestSchema,
} from "./models/bucket-v1-engine-runs-actions-request.js";
export { castSchema, type Cast } from "./models/cast.js";
export { Code, codeSchema } from "./models/code.js";
export { CodeBriefunsupported, codeBriefunsupportedSchema } from "./models/code-briefunsupported.js";
export { CodeInsufficientscope, codeInsufficientscopeSchema } from "./models/code-insufficientscope.js";
export { creditPackSchema, type CreditPack } from "./models/credit-pack.js";
export { Decision, decisionSchema } from "./models/decision.js";
export { dropActionTakenSchema, type DropActionTaken } from "./models/drop-action-taken.js";
export { dropApprovedSchema, type DropApproved } from "./models/drop-approved.js";
export { dropArtifactActionSchema, type DropArtifactAction } from "./models/drop-artifact-action.js";
export { dropBoardArtifactSchema, type DropBoardArtifact } from "./models/drop-board-artifact.js";
export { dropBriefSchema, type DropBrief } from "./models/drop-brief.js";
export { dropBriefArtifactSchema, type DropBriefArtifact } from "./models/drop-brief-artifact.js";
export { dropConceptArtifactSchema, type DropConceptArtifact } from "./models/drop-concept-artifact.js";
export { dropCounterSchema, type DropCounter } from "./models/drop-counter.js";
export { dropDeletedSchema, type DropDeleted } from "./models/drop-deleted.js";
export { dropDetailSchema, type DropDetail } from "./models/drop-detail.js";
export { dropDirectorNoteSchema, type DropDirectorNote } from "./models/drop-director-note.js";
export { dropEntitiesSchema, type DropEntities } from "./models/drop-entities.js";
export { dropErrorSchema, type DropError } from "./models/drop-error.js";
export { dropErrorErrorSchema, type DropErrorError } from "./models/drop-error-error.js";
export { dropLaneSchema, type DropLane } from "./models/drop-lane.js";
export { dropLanesSchema, type DropLanes } from "./models/drop-lanes.js";
export { dropListSchema, type DropList } from "./models/drop-list.js";
export { dropMediaSchema, type DropMedia } from "./models/drop-media.js";
export { dropMediaArtifactSchema, type DropMediaArtifact } from "./models/drop-media-artifact.js";
export { dropMessageSchema, type DropMessage } from "./models/drop-message.js";
export { dropNotFoundSchema, type DropNotFound } from "./models/unions/drop-not-found.js";
export { dropPendingApprovalSchema, type DropPendingApproval } from "./models/drop-pending-approval.js";
export { dropPieceReviewSchema, type DropPieceReview } from "./models/drop-piece-review.js";
export { dropProposalSchema, type DropProposal } from "./models/drop-proposal.js";
export { dropQuestionSchema, type DropQuestion } from "./models/drop-question.js";
export { dropQuestionsArtifactSchema, type DropQuestionsArtifact } from "./models/drop-questions-artifact.js";
export { dropQuoteSchema, type DropQuote } from "./models/drop-quote.js";
export { dropResearchArtifactSchema, type DropResearchArtifact } from "./models/drop-research-artifact.js";
export { dropRunSchema, type DropRun } from "./models/drop-run.js";
export { dropRunEnvelopeSchema, type DropRunEnvelope } from "./models/drop-run-envelope.js";
export { dropShareSchema, type DropShare } from "./models/drop-share.js";
export {
  dropStoryboardArtifactSchema,
  type DropStoryboardArtifact,
} from "./models/drop-storyboard-artifact.js";
export { dropStoryboardShotSchema, type DropStoryboardShot } from "./models/drop-storyboard-shot.js";
export { dropTaskSchema, type DropTask } from "./models/drop-task.js";
export { dropToolGroupSchema, type DropToolGroup } from "./models/drop-tool-group.js";
export { dropTurnSchema, type DropTurn } from "./models/drop-turn.js";
export { DurationS, durationSSchema } from "./models/duration-s.js";
export { errorSchema, type Error } from "./models/error.js";
export { errorErrorSchema, type ErrorError } from "./models/error-error.js";
export { errorItemSchema, type ErrorItem } from "./models/error-item.js";
export { errorResultSchema, type ErrorResult } from "./models/error-result.js";
export { ErrorVisionUnavailable, errorVisionUnavailableSchema } from "./models/error-vision-unavailable.js";
export { errorWithCodeSchema, type ErrorWithCode } from "./models/error-with-code.js";
export { featuresSchema, type Features } from "./models/features.js";
export { freeCreditsSchema, type FreeCredits } from "./models/free-credits.js";
export { freeTierSchema, type FreeTier } from "./models/free-tier.js";
export { generationAcceptedSchema, type GenerationAccepted } from "./models/generation-accepted.js";
export { generationErrorSchema, type GenerationError } from "./models/generation-error.js";
export { generationErrorErrorSchema, type GenerationErrorError } from "./models/generation-error-error.js";
export { generationJobSchema, type GenerationJob } from "./models/generation-job.js";
export { Goal, goalSchema } from "./models/goal.js";
export { Id, idSchema } from "./models/id.js";
export { IdentityType, identityTypeSchema } from "./models/identity-type.js";
export { imageRefSchema, type ImageRef } from "./models/image-ref.js";
export { itemSchema, type Item } from "./models/item.js";
export {
  itemV1ModelsCostResponseSchema,
  type ItemV1ModelsCostResponse,
} from "./models/item-v1-models-cost-response.js";
export { Kind, kindSchema } from "./models/kind.js";
export {
  KindDropResearchArtifact,
  kindDropResearchArtifactSchema,
} from "./models/kind-drop-research-artifact.js";
export { KindDropTask, kindDropTaskSchema } from "./models/kind-drop-task.js";
export { KindImage, kindImageSchema } from "./models/kind-image.js";
export { Lane, laneSchema } from "./models/lane.js";
export { LaneDropRun, laneDropRunSchema } from "./models/lane-drop-run.js";
export { liveSchema, type Live } from "./models/live.js";
export { lookSchema, type Look } from "./models/look.js";
export { mcpSchema, type Mcp } from "./models/mcp.js";
export { metaSchema, type Meta } from "./models/meta.js";
export { Mode, modeSchema } from "./models/mode.js";
export { modelSchema, type Model } from "./models/model.js";
export { nextStepSchema, type NextStep } from "./models/next-step.js";
export { offerSchema, type Offer } from "./models/offer.js";
export { operationSchema, type Operation } from "./models/operation.js";
export { outputSchema, type Output } from "./models/output.js";
export { outputDropTaskSchema, type OutputDropTask } from "./models/output-drop-task.js";
export {
  outputDropTaskOneOfSchema,
  type OutputDropTaskOneOf,
} from "./models/unions/output-drop-task-one-of.js";
export { Phase, phaseSchema } from "./models/phase.js";
export { plansSchema, type Plans } from "./models/plans.js";
export { plansWithIdSchema, type PlansWithId } from "./models/plans-with-id.js";
export { proposalSchema, type Proposal } from "./models/proposal.js";
export { referenceSchema, type Reference } from "./models/reference.js";
export { referenceAnalyzingSchema, type ReferenceAnalyzing } from "./models/reference-analyzing.js";
export { ReferenceClass, referenceClassSchema } from "./models/reference-class.js";
export { referenceErrorSchema, type ReferenceError } from "./models/reference-error.js";
export { referenceErrorErrorSchema, type ReferenceErrorError } from "./models/reference-error-error.js";
export { referenceFactsSchema, type ReferenceFacts } from "./models/reference-facts.js";
export { referenceReadSchema, type ReferenceRead } from "./models/reference-read.js";
export { referenceReadySchema, type ReferenceReady } from "./models/reference-ready.js";
export { referenceRightsSchema, type ReferenceRights } from "./models/reference-rights.js";
export { referenceShotSchema, type ReferenceShot } from "./models/reference-shot.js";
export { Refusal, refusalSchema } from "./models/refusal.js";
export { Required, requiredSchema } from "./models/required.js";
export { ResponseType, responseTypeSchema } from "./models/response-type.js";
export { resultSchema, type Result } from "./models/result.js";
export {
  resultAiContentDropDiscoveryApiSchema,
  type ResultAiContentDropDiscoveryApi,
} from "./models/result-ai-content-drop-discovery-api.js";
export { Role, roleSchema } from "./models/role.js";
export { rubricSchema, type Rubric } from "./models/rubric.js";
export { shareSchema, type Share } from "./models/share.js";
export { signupInitiatedSchema, type SignupInitiated } from "./models/signup-initiated.js";
export { Source, sourceSchema } from "./models/source.js";
export {
  SourceDropQuestionsArtifact,
  sourceDropQuestionsArtifactSchema,
} from "./models/source-drop-questions-artifact.js";
export { sourceDropToolGroupSchema, type SourceDropToolGroup } from "./models/source-drop-tool-group.js";
export {
  SourceV1EngineChatRequest,
  sourceV1EngineChatRequestSchema,
} from "./models/source-v1-engine-chat-request.js";
export { Status, statusSchema } from "./models/status.js";
export {
  StatusAiContentDropGenerationApi,
  statusAiContentDropGenerationApiSchema,
} from "./models/status-ai-content-drop-generation-api.js";
export { StatusDropMedia, statusDropMediaSchema } from "./models/status-drop-media.js";
export { StatusDropTask, statusDropTaskSchema } from "./models/status-drop-task.js";
export { StatusDropToolGroup, statusDropToolGroupSchema } from "./models/status-drop-tool-group.js";
export { StatusReferenceRead, statusReferenceReadSchema } from "./models/status-reference-read.js";
export { ThinkingMode, thinkingModeSchema } from "./models/thinking-mode.js";
export { tileSchema, type Tile } from "./models/tile.js";
export { Type, typeSchema } from "./models/type.js";
export {
  v1AuthRegisterRequestSchema,
  type V1AuthRegisterRequest,
} from "./models/v1-auth-register-request.js";
export { v1BatchRequestSchema, type V1BatchRequest } from "./models/v1-batch-request.js";
export { v1BatchResponseSchema, type V1BatchResponse } from "./models/v1-batch-response.js";
export {
  v1EngineAnalyzeResponseSchema,
  type V1EngineAnalyzeResponse,
} from "./models/unions/v1-engine-analyze-response.js";
export {
  v1EngineAnalyzeResponseAnalyzeReferenceSchema,
  type V1EngineAnalyzeResponseAnalyzeReference,
} from "./models/unions/v1-engine-analyze-response-analyze-reference.js";
export { v1EngineChatRequestSchema, type V1EngineChatRequest } from "./models/v1-engine-chat-request.js";
export {
  v1EngineChatResponseSchema,
  type V1EngineChatResponse,
} from "./models/unions/v1-engine-chat-response.js";
export {
  v1EngineReferencesResponseSchema,
  type V1EngineReferencesResponse,
} from "./models/unions/v1-engine-references-response.js";
export {
  v1EngineReferencesResponseCreateReferenceSchema,
  type V1EngineReferencesResponseCreateReference,
} from "./models/unions/v1-engine-references-response-create-reference.js";
export {
  v1EngineRunsActionsRequestSchema,
  type V1EngineRunsActionsRequest,
} from "./models/v1-engine-runs-actions-request.js";
export {
  v1EngineRunsAnswerRequestSchema,
  type V1EngineRunsAnswerRequest,
} from "./models/v1-engine-runs-answer-request.js";
export {
  v1EngineRunsApproveRequestSchema,
  type V1EngineRunsApproveRequest,
} from "./models/v1-engine-runs-approve-request.js";
export {
  v1EngineRunsInterjectRequestSchema,
  type V1EngineRunsInterjectRequest,
} from "./models/v1-engine-runs-interject-request.js";
export {
  v1EngineRunsProposeRequestSchema,
  type V1EngineRunsProposeRequest,
} from "./models/v1-engine-runs-propose-request.js";
export {
  v1EngineRunsProposeResponseSchema,
  type V1EngineRunsProposeResponse,
} from "./models/unions/v1-engine-runs-propose-response.js";
export {
  v1EngineRunsReferenceClassRequestSchema,
  type V1EngineRunsReferenceClassRequest,
} from "./models/v1-engine-runs-reference-class-request.js";
export { v1EngineRunsRequestSchema, type V1EngineRunsRequest } from "./models/v1-engine-runs-request.js";
export {
  v1EngineRunsRequestUpdateDropSchema,
  type V1EngineRunsRequestUpdateDrop,
} from "./models/v1-engine-runs-request-update-drop.js";
export {
  v1EngineRunsResponseSchema,
  type V1EngineRunsResponse,
} from "./models/unions/v1-engine-runs-response.js";
export {
  v1GenerateImageRequestSchema,
  type V1GenerateImageRequest,
} from "./models/v1-generate-image-request.js";
export {
  v1GenerateVideoRequestSchema,
  type V1GenerateVideoRequest,
} from "./models/v1-generate-video-request.js";
export { v1MeResponseSchema, type V1MeResponse } from "./models/v1-me-response.js";
export { v1ModelsCostRequestSchema, type V1ModelsCostRequest } from "./models/v1-models-cost-request.js";
export { v1ModelsCostResponseSchema, type V1ModelsCostResponse } from "./models/v1-models-cost-response.js";
export {
  v1ModelsCostResponseEstimateCostBatchSchema,
  type V1ModelsCostResponseEstimateCostBatch,
} from "./models/v1-models-cost-response-estimate-cost-batch.js";
export { v1ModelsResponseSchema, type V1ModelsResponse } from "./models/v1-models-response.js";
export { v1ResponseSchema, type V1Response } from "./models/v1-response.js";
export { v1VideosResponseSchema, type V1VideosResponse } from "./models/v1-videos-response.js";
export { Verdict, verdictSchema } from "./models/verdict.js";
export { videoSchema, type Video } from "./models/video.js";
export { Word, wordSchema } from "./models/word.js";
export { XSandbox, xSandboxSchema } from "./models/xsandbox.js";
export { Sandbox, sandboxSchema } from "./models/sandbox.js";

export {
  CoreError as AicontentdropComError,
  ResponseError,
  DecodeError,
  EncodeError,
  ConnectionError,
  TimeoutError,
  AuthError,
  PaginationError,
  ConfigurationError,
} from "./core/errors.js";
export { ApiError } from "./core/api-error.js";
export { SchemaError } from "./core/validation/schema-error.js";
export {
  defaultLoggingOptions,
  type LoggingOptions,
  type RequestLoggingOptions,
  type Logger,
  type LogDetails,
  type HttpRequestDetails,
  type RequestHeadersDetails,
  type RequestBodyDetails,
  type HttpResponseDetails,
  type ResponseHeadersDetails,
  type HttpRetryingDetails,
  type HttpFailedDetails,
  type LogLevel,
} from "./core/logging.js";
export type { ApiPromise, ApiResult } from "./core/api-promise.js";
export type { Pageable, PageableApiResult } from "./core/pagination/pageable.js";
export type { HttpMethod, RequestOptions } from "./core/api-request.js";
export type { RetryOptions, RequestRetryOptions, RetryAttempt, RetryReason } from "./core/retry.js";
export type { HookOptions, BeforeRequestHook, AfterResponseHook, HookContext } from "./core/hooks.js";
export type { BinaryContent, BinaryData, BinaryErrorContent, FileData, FileInput } from "./core/binary.js";
export type { ErrorKind } from "./core/errors.js";
export type { Declared, Undeclared } from "./core/api-error.js";
export type { Schema, EnumSchema, Encoded, ValidationResult, JsonValue } from "./core/validation/schema.js";
