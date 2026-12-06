<!-- Generated file — do not edit; regenerated with the SDK. -->

# Models — operations

Accessor: `client.models` · Source: `src/resources/models.ts` · 4 operations · Request and error types: namespace `Models`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### estimateCostBatch

- **Signature**: `estimateCostBatch(request: Models.EstimateCostBatchRequest, options?: RequestOptions): ApiPromise<V1ModelsCostResponseEstimateCostBatch, Models.EstimateCostBatchError>`
- **Wire**: `POST /v1/models/cost`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `V1ModelsCostResponseEstimateCostBatch`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Models.EstimateCostBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.EstimateCostBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1ModelsCostRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1ModelsCostRequest` | `v1ModelsCostRequestSchema` | `src/models/v1-models-cost-request.ts` |
| `V1ModelsCostResponseEstimateCostBatch` | `v1ModelsCostResponseEstimateCostBatchSchema` | `src/models/v1-models-cost-response-estimate-cost-batch.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### estimateModelCost

- **Signature**: `estimateModelCost(request: Models.EstimateModelCostRequest, options?: RequestOptions): ApiPromise<V1ModelsCostResponse, Models.EstimateModelCostError>`
- **Wire**: `GET /v1/models/{id}/cost`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1ModelsCostResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Models.EstimateModelCostError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [404] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.EstimateModelCostRequest` (2):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `id` | `path` | `string` | yes | — |
| `quantity` | `query` | `number` | no | `1` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1ModelsCostResponse` | `v1ModelsCostResponseSchema` | `src/models/v1-models-cost-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listModels

- **Signature**: `listModels(request?: Models.ListModelsRequest, options?: RequestOptions): ApiPromise<V1ModelsResponse, Models.ListModelsError>`
- **Wire**: `GET /v1/models`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1ModelsResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Models.ListModelsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [429] `Error` · `"error2"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Models.ListModelsRequest` (2):

| Field | Channel | Wire | Type | Req | Default |
| --- | --- | --- | --- | --- | --- |
| `type` | `query` | — | `Type` | no | `Type.Video` |
| `maxCredits` | `query` | `max_credits` | `number` | no | — |

| Type | Schema value | Source |
| --- | --- | --- |
| `Type` | `typeSchema` | `src/models/type.ts` |
| `V1ModelsResponse` | `v1ModelsResponseSchema` | `src/models/v1-models-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listPlans

- **Signature**: `listPlans(options?: RequestOptions): ApiPromise<Plans, Models.ListPlansError>`
- **Wire**: `GET /v1/plans`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Plans`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Models.ListPlansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [429] `Error` · `"error2"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `Plans` | `plansSchema` | `src/models/plans.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

