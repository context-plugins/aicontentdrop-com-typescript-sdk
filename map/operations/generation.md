<!-- Generated file — do not edit; regenerated with the SDK. -->

# Generation — operations

Accessor: `client.generation` · Source: `src/resources/generation.ts` · 4 operations · Request and error types: namespace `Generation`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### generateImage

- **Signature**: `generateImage(request: Generation.GenerateImageRequest, options?: RequestOptions): ApiPromise<GenerationAccepted, Generation.GenerateImageError>`
- **Wire**: `POST /v1/generate/image`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `GenerationAccepted`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Generation.GenerateImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"generationError"` [400] `GenerationError` · `"error"` [401] `Error` · `"generationError2"` [402] `GenerationError` · `"generationError3"` [409] `GenerationError` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.GenerateImageRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sandbox` | `query` | — | `Sandbox` | no |
| `xSandbox` | `header` | `X-Sandbox` | `XSandbox` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `V1GenerateImageRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sandbox` | `sandboxSchema` | `src/models/sandbox.ts` |
| `XSandbox` | `xSandboxSchema` | `src/models/xsandbox.ts` |
| `V1GenerateImageRequest` | `v1GenerateImageRequestSchema` | `src/models/v1-generate-image-request.ts` |
| `GenerationAccepted` | `generationAcceptedSchema` | `src/models/generation-accepted.ts` |
| `GenerationError` | `generationErrorSchema` | `src/models/generation-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### generateVideo

- **Signature**: `generateVideo(request: Generation.GenerateVideoRequest, options?: RequestOptions): ApiPromise<GenerationAccepted, Generation.GenerateVideoError>`
- **Wire**: `POST /v1/generate/video`
- **Auth**: `apiKeyAuth`
- **Request body**: `application/json` — the `body` field
- **Returns**: `GenerationAccepted`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Generation.GenerateVideoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"generationError"` [400] `GenerationError` · `"error"` [401] `Error` · `"generationError2"` [402] `GenerationError` · `"generationError3"` [409] `GenerationError` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.GenerateVideoRequest` (4):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `sandbox` | `query` | — | `Sandbox` | no |
| `xSandbox` | `header` | `X-Sandbox` | `XSandbox` | no |
| `idempotencyKey` | `header` | `Idempotency-Key` | `string` | no |
| `body` | `body` | — | `V1GenerateVideoRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Sandbox` | `sandboxSchema` | `src/models/sandbox.ts` |
| `XSandbox` | `xSandboxSchema` | `src/models/xsandbox.ts` |
| `V1GenerateVideoRequest` | `v1GenerateVideoRequestSchema` | `src/models/v1-generate-video-request.ts` |
| `GenerationAccepted` | `generationAcceptedSchema` | `src/models/generation-accepted.ts` |
| `GenerationError` | `generationErrorSchema` | `src/models/generation-error.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getVideo

- **Signature**: `getVideo(request: Generation.GetVideoRequest, options?: RequestOptions): ApiPromise<Video, Generation.GetVideoError>`
- **Wire**: `GET /v1/videos/{id}`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `Video`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Generation.GetVideoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [404] `Error` · `"error3"` [429] `Error` · `"error4"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.GetVideoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `id` | `path` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `Video` | `videoSchema` | `src/models/video.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### listVideos

- **Signature**: `listVideos(request?: Generation.ListVideosRequest, options?: RequestOptions): ApiPromise<V1VideosResponse, Generation.ListVideosError>`
- **Wire**: `GET /v1/videos`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1VideosResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Generation.ListVideosError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Generation.ListVideosRequest` (3):

| Field | Channel | Type | Req | Default |
| --- | --- | --- | --- | --- |
| `limit` | `query` | `number` | no | `20` |
| `cursor` | `query` | `string` | no | — |
| `offset` | `query` | `number` | no | `0` |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1VideosResponse` | `v1VideosResponseSchema` | `src/models/v1-videos-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

