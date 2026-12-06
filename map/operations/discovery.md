<!-- Generated file — do not edit; regenerated with the SDK. -->

# Discovery — operations

Accessor: `client.discovery` · Source: `src/resources/discovery.ts` · 4 operations · Request and error types: namespace `Discovery`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### askNaturalLanguage

- **Signature**: `askNaturalLanguage(request: Discovery.AskNaturalLanguageRequest, options?: RequestOptions): ApiPromise<AskResponse, Discovery.AskNaturalLanguageError>`
- **Wire**: `POST /ask`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AskResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Discovery.AskNaturalLanguageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.AskNaturalLanguageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AskRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AskRequest` | `askRequestSchema` | `src/models/ask-request.ts` |
| `AskResponse` | `askResponseSchema` | `src/models/ask-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### askNaturalLanguageGet

- **Signature**: `askNaturalLanguageGet(request: Discovery.AskNaturalLanguageGetRequest, options?: RequestOptions): ApiPromise<AskResponse, Discovery.AskNaturalLanguageGetError>`
- **Wire**: `GET /ask`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AskResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Discovery.AskNaturalLanguageGetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Discovery.AskNaturalLanguageGetRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `query` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AskResponse` | `askResponseSchema` | `src/models/ask-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getAgentSkillsIndex

- **Signature**: `getAgentSkillsIndex(options?: RequestOptions): ApiPromise<AgentSkillsIndex, Discovery.GetAgentSkillsIndexError>`
- **Wire**: `GET /.well-known/agent-skills/index.json`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `AgentSkillsIndex`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Discovery.GetAgentSkillsIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [429] `Error` · `"error2"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentSkillsIndex` | `agentSkillsIndexSchema` | `src/models/agent-skills-index.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getApiIndex

- **Signature**: `getApiIndex(options?: RequestOptions): ApiPromise<V1Response, Discovery.GetApiIndexError>`
- **Wire**: `GET /v1`
- **Auth**: none — public; no credential is sent
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1Response`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Discovery.GetApiIndexError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [429] `Error` · `"error2"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `V1Response` | `v1ResponseSchema` | `src/models/v1-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

