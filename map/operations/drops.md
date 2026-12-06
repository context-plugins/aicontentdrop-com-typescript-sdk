<!-- Generated file — do not edit; regenerated with the SDK. -->

# Drops — operations

Accessor: `client.drops` · Source: `src/resources/drops.ts` · 19 operations · Request and error types: namespace `Drops`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### actOnDropArtifact

- **Signature**: `actOnDropArtifact(request: Drops.ActOnDropArtifactRequest, options?: RequestOptions): ApiPromise<DropActionTaken, Drops.ActOnDropArtifactError>`
- **Wire**: `POST /v1/engine/runs/{id}/actions/{actionId}`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropActionTaken`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ActOnDropArtifactError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError3"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.ActOnDropArtifactRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `actionId` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsActionsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsActionsRequest` | `v1EngineRunsActionsRequestSchema` | `src/models/v1-engine-runs-actions-request.ts` |
| `DropActionTaken` | `dropActionTakenSchema` | `src/models/drop-action-taken.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### analyzeReference

- **Signature**: `analyzeReference(request: Drops.AnalyzeReferenceRequest, options?: RequestOptions): ApiPromise<ReferenceReady, Drops.AnalyzeReferenceError>`
- **Wire**: `POST /v1/engine/analyze`
- **Auth**: `apiKeyAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReferenceReady`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.AnalyzeReferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v1EngineAnalyzeResponse"` [400] `V1EngineAnalyzeResponse` · `"error"` [401] `Error` · `"referenceError"` [403] `ReferenceError` · `"dropNotFound"` [404] `DropNotFound` · `"referenceError2"` [408] `ReferenceError` · `"referenceError3"` [413] `ReferenceError` · `"referenceError4"` [415] `ReferenceError` · `"v1EngineAnalyzeResponseAnalyzeReference"` [429] `V1EngineAnalyzeResponseAnalyzeReference` · `"dropError"` [500] `DropError` · `"referenceError5"` [503] `ReferenceError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.AnalyzeReferenceRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `xAcdReferenceWaitMs` | `header` | `X-ACD-Reference-Wait-Ms` | `number` | no | `55000` |
| `file` | `form` | — | `FileInput` | yes | — |
| `rights` | `form` | — | `string` | no | — |
| `context` | `form` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferenceReady` | `referenceReadySchema` | `src/models/reference-ready.ts` |
| `V1EngineAnalyzeResponse` | `v1EngineAnalyzeResponseSchema` | `src/models/unions/v1-engine-analyze-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `ReferenceError` | `referenceErrorSchema` | `src/models/reference-error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |
| `V1EngineAnalyzeResponseAnalyzeReference` | `v1EngineAnalyzeResponseAnalyzeReferenceSchema` | `src/models/unions/v1-engine-analyze-response-analyze-reference.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |

### answerDrop

- **Signature**: `answerDrop(request: Drops.AnswerDropRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.AnswerDropError>`
- **Wire**: `POST /v1/engine/runs/{id}/answer`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.AnswerDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError3"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.AnswerDropRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsAnswerRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsAnswerRequest` | `v1EngineRunsAnswerRequestSchema` | `src/models/v1-engine-runs-answer-request.ts` |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### approveDropSpend

- **Signature**: `approveDropSpend(request: Drops.ApproveDropSpendRequest, options?: RequestOptions): ApiPromise<DropApproved, Drops.ApproveDropSpendError>`
- **Wire**: `POST /v1/engine/runs/{id}/approve`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropApproved`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ApproveDropSpendError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError3"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.ApproveDropSpendRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsApproveRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsApproveRequest` | `v1EngineRunsApproveRequestSchema` | `src/models/v1-engine-runs-approve-request.ts` |
| `DropApproved` | `dropApprovedSchema` | `src/models/drop-approved.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### askDrop

- **Signature**: `askDrop(request: Drops.AskDropRequest, options?: RequestOptions): ApiPromise<DropTurn, Drops.AskDropError>`
- **Wire**: `POST /v1/engine/chat`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropTurn`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.AskDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [402] `DropError` · `"dropError3"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError4"` [409] `DropError` · `"v1EngineChatResponse"` [429] `V1EngineChatResponse` · `"dropError5"` [500] `DropError` · `"dropError6"` [503] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.AskDropRequest` (2):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAcdWaitMs` | `header` | `X-ACD-Wait-Ms` | `number` | no |
| `body` | `body` | — | `V1EngineChatRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineChatRequest` | `v1EngineChatRequestSchema` | `src/models/v1-engine-chat-request.ts` |
| `DropTurn` | `dropTurnSchema` | `src/models/drop-turn.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |
| `V1EngineChatResponse` | `v1EngineChatResponseSchema` | `src/models/unions/v1-engine-chat-response.ts` |

### createReference

- **Signature**: `createReference(request: Drops.CreateReferenceRequest, options?: RequestOptions): ApiPromise<ReferenceReady, Drops.CreateReferenceError>`
- **Wire**: `POST /v1/engine/references`
- **Auth**: `apiKeyAuth`
- **Request body**: `multipart/form-data` — every field marked `form`. `file` is a file part, framed as bytes rather than encoded. The platform writes the boundary, or the SDK does when a file part streams
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ReferenceReady`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.CreateReferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"v1EngineReferencesResponse"` [400] `V1EngineReferencesResponse` · `"error"` [401] `Error` · `"referenceError"` [403] `ReferenceError` · `"dropNotFound"` [404] `DropNotFound` · `"referenceError2"` [408] `ReferenceError` · `"referenceError3"` [413] `ReferenceError` · `"referenceError4"` [415] `ReferenceError` · `"v1EngineReferencesResponseCreateReference"` [429] `V1EngineReferencesResponseCreateReference` · `"dropError"` [500] `DropError` · `"referenceError5"` [503] `ReferenceError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.CreateReferenceRequest` (4):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `xAcdReferenceWaitMs` | `header` | `X-ACD-Reference-Wait-Ms` | `number` | no | `55000` |
| `file` | `form` | — | `FileInput` | yes | — |
| `rights` | `form` | — | `string` | no | — |
| `context` | `form` | — | `string` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferenceReady` | `referenceReadySchema` | `src/models/reference-ready.ts` |
| `V1EngineReferencesResponse` | `v1EngineReferencesResponseSchema` | `src/models/unions/v1-engine-references-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `ReferenceError` | `referenceErrorSchema` | `src/models/reference-error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |
| `V1EngineReferencesResponseCreateReference` | `v1EngineReferencesResponseCreateReferenceSchema` | `src/models/unions/v1-engine-references-response-create-reference.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |

### deleteDrop

- **Signature**: `deleteDrop(request: Drops.DeleteDropRequest, options?: RequestOptions): ApiPromise<DropDeleted, Drops.DeleteDropError>`
- **Wire**: `DELETE /v1/engine/runs/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropDeleted`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.DeleteDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"dropError2"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError3"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.DeleteDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropDeleted` | `dropDeletedSchema` | `src/models/drop-deleted.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### getDrop

- **Signature**: `getDrop(request: Drops.GetDropRequest, options?: RequestOptions): ApiPromise<DropDetail, Drops.GetDropError>`
- **Wire**: `GET /v1/engine/runs/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DropDetail`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.GetDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.GetDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropDetail` | `dropDetailSchema` | `src/models/drop-detail.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### getReference

- **Signature**: `getReference(request: Drops.GetReferenceRequest, options?: RequestOptions): ApiPromise<ReferenceRead, Drops.GetReferenceError>`
- **Wire**: `GET /v1/engine/references/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `ReferenceRead`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.GetReferenceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.GetReferenceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReferenceRead` | `referenceReadSchema` | `src/models/reference-read.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### interjectDrop

- **Signature**: `interjectDrop(request: Drops.InterjectDropRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.InterjectDropError>`
- **Wire**: `POST /v1/engine/runs/{id}/interject`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.InterjectDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError3"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.InterjectDropRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsInterjectRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsInterjectRequest` | `v1EngineRunsInterjectRequestSchema` | `src/models/v1-engine-runs-interject-request.ts` |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### listDrops

- **Signature**: `listDrops(request?: Drops.ListDropsRequest, options?: RequestOptions): ApiPromise<DropList, Drops.ListDropsError>`
- **Wire**: `GET /v1/engine/runs`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DropList`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ListDropsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.ListDropsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `limit` | `query` | `number` | no |
| `before` | `query` | `Date` (date-time) | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropList` | `dropListSchema` | `src/models/drop-list.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### listLanes

- **Signature**: `listLanes(options?: RequestOptions): ApiPromise<DropLanes, Drops.ListLanesError>`
- **Wire**: `GET /v1/engine/lanes`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `DropLanes`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ListLanesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DropLanes` | `dropLanesSchema` | `src/models/drop-lanes.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### proposeDrop

- **Signature**: `proposeDrop(request: Drops.ProposeDropRequest, options?: RequestOptions): ApiPromise<DropProposal, Drops.ProposeDropError>`
- **Wire**: `POST /v1/engine/runs/propose`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropProposal`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ProposeDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"dropError2"` [422] `DropError` · `"v1EngineRunsProposeResponse"` [429] `V1EngineRunsProposeResponse` · `"dropError3"` [500] `DropError` · `"dropError4"` [503] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.ProposeDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1EngineRunsProposeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsProposeRequest` | `v1EngineRunsProposeRequestSchema` | `src/models/v1-engine-runs-propose-request.ts` |
| `DropProposal` | `dropProposalSchema` | `src/models/drop-proposal.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |
| `V1EngineRunsProposeResponse` | `v1EngineRunsProposeResponseSchema` | `src/models/unions/v1-engine-runs-propose-response.ts` |

### setReferenceClass

- **Signature**: `setReferenceClass(request: Drops.SetReferenceClassRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.SetReferenceClassError>`
- **Wire**: `POST /v1/engine/runs/{id}/reference-class`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.SetReferenceClassError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"referenceError"` [403] `ReferenceError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError2"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError3"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.SetReferenceClassRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsReferenceClassRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsReferenceClassRequest` | `v1EngineRunsReferenceClassRequestSchema` | `src/models/v1-engine-runs-reference-class-request.ts` |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `ReferenceError` | `referenceErrorSchema` | `src/models/reference-error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### shareDrop

- **Signature**: `shareDrop(request: Drops.ShareDropRequest, options?: RequestOptions): ApiPromise<DropShare, Drops.ShareDropError>`
- **Wire**: `POST /v1/engine/runs/{id}/share`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropShare`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.ShareDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.ShareDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropShare` | `dropShareSchema` | `src/models/drop-share.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### startDrop

- **Signature**: `startDrop(request: Drops.StartDropRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.StartDropError>`
- **Wire**: `POST /v1/engine/runs`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.StartDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [402] `DropError` · `"dropError3"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"v1EngineRunsResponse"` [429] `V1EngineRunsResponse` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.StartDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1EngineRunsRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsRequest` | `v1EngineRunsRequestSchema` | `src/models/v1-engine-runs-request.ts` |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |
| `V1EngineRunsResponse` | `v1EngineRunsResponseSchema` | `src/models/unions/v1-engine-runs-response.ts` |

### stopDrop

- **Signature**: `stopDrop(request: Drops.StopDropRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.StopDropError>`
- **Wire**: `POST /v1/engine/runs/{id}/stop`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.StopDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"dropError3"` [503] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.StopDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### unshareDrop

- **Signature**: `unshareDrop(request: Drops.UnshareDropRequest, options?: RequestOptions): ApiPromise<DropDeleted, Drops.UnshareDropError>`
- **Wire**: `DELETE /v1/engine/runs/{id}/share`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropDeleted`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.UnshareDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropNotFound"` [404] `DropNotFound` · `"error2"` [429] `Error` · `"dropError2"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.UnshareDropRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `DropDeleted` | `dropDeletedSchema` | `src/models/drop-deleted.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

### updateDrop

- **Signature**: `updateDrop(request: Drops.UpdateDropRequest, options?: RequestOptions): ApiPromise<DropRunEnvelope, Drops.UpdateDropError>`
- **Wire**: `PATCH /v1/engine/runs/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DropRunEnvelope`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Drops.UpdateDropError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"dropError"` [400] `DropError` · `"error"` [401] `Error` · `"dropError2"` [403] `DropError` · `"dropNotFound"` [404] `DropNotFound` · `"dropError3"` [409] `DropError` · `"error2"` [429] `Error` · `"dropError4"` [500] `DropError` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Drops.UpdateDropRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |
| `body` | `body` | `V1EngineRunsRequestUpdateDrop` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1EngineRunsRequestUpdateDrop` | `v1EngineRunsRequestUpdateDropSchema` | `src/models/v1-engine-runs-request-update-drop.ts` |
| `DropRunEnvelope` | `dropRunEnvelopeSchema` | `src/models/drop-run-envelope.ts` |
| `DropError` | `dropErrorSchema` | `src/models/drop-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |
| `DropNotFound` | `dropNotFoundSchema` | `src/models/unions/drop-not-found.ts` |

