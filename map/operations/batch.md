<!-- Generated file — do not edit; regenerated with the SDK. -->

# Batch — operations

Accessor: `client.batch` · Source: `src/resources/batch.ts` · 1 operation · Request and error types: namespace `Batch`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### runBatch

- **Signature**: `runBatch(request: Batch.RunBatchRequest, options?: RequestOptions): ApiPromise<V1BatchResponse, Batch.RunBatchError>`
- **Wire**: `POST /v1/batch`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `V1BatchResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Batch.RunBatchError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Batch.RunBatchRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1BatchRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1BatchRequest` | `v1BatchRequestSchema` | `src/models/v1-batch-request.ts` |
| `V1BatchResponse` | `v1BatchResponseSchema` | `src/models/v1-batch-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

