<!-- Generated file — do not edit; regenerated with the SDK. -->

# Account — operations

Accessor: `client.account` · Source: `src/resources/account.ts` · 4 operations · Request and error types: namespace `Account`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### claimAgentToken

- **Signature**: `claimAgentToken(request: Account.ClaimAgentTokenRequest, options?: RequestOptions): ApiPromise<AgentTokenClaim, Account.ClaimAgentTokenError>`
- **Wire**: `POST /agent/auth/claim`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentTokenClaim`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Account.ClaimAgentTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.ClaimAgentTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentAuthClaimRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentAuthClaimRequest` | `agentAuthClaimRequestSchema` | `src/models/agent-auth-claim-request.ts` |
| `AgentTokenClaim` | `agentTokenClaimSchema` | `src/models/agent-token-claim.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### getAccount

- **Signature**: `getAccount(options?: RequestOptions): ApiPromise<V1MeResponse, Account.GetAccountError>`
- **Wire**: `GET /v1/me`
- **Auth**: `apiKeyAuth`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `V1MeResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Account.GetAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [401] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `V1MeResponse` | `v1MeResponseSchema` | `src/models/v1-me-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### registerAgent

- **Signature**: `registerAgent(request?: Account.RegisterAgentRequest, options?: RequestOptions): ApiPromise<AgentRegistration, Account.RegisterAgentError>`
- **Wire**: `POST /agent/auth/register`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentRegistration`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Account.RegisterAgentError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.RegisterAgentRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentAuthRegisterRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentAuthRegisterRequest` | `agentAuthRegisterRequestSchema` | `src/models/agent-auth-register-request.ts` |
| `AgentRegistration` | `agentRegistrationSchema` | `src/models/agent-registration.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

### revokeAgentToken

- **Signature**: `revokeAgentToken(request: Account.RevokeAgentTokenRequest, options?: RequestOptions): ApiPromise<AgentAuthRevokeResponse, Account.RevokeAgentTokenError>`
- **Wire**: `POST /agent/auth/revoke`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AgentAuthRevokeResponse`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Account.RevokeAgentTokenError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Account.RevokeAgentTokenRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AgentAuthRevokeRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `AgentAuthRevokeRequest` | `agentAuthRevokeRequestSchema` | `src/models/agent-auth-revoke-request.ts` |
| `AgentAuthRevokeResponse` | `agentAuthRevokeResponseSchema` | `src/models/agent-auth-revoke-response.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

