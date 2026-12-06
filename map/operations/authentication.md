<!-- Generated file — do not edit; regenerated with the SDK. -->

# Authentication — operations

Accessor: `client.authentication` · Source: `src/resources/authentication.ts` · 1 operation · Request and error types: namespace `Authentication`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `aicontentdrop-com`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### initiateSignup

- **Signature**: `initiateSignup(request: Authentication.InitiateSignupRequest, options?: RequestOptions): ApiPromise<SignupInitiated, Authentication.InitiateSignupError>`
- **Wire**: `POST /v1/auth/register`
- **Auth**: none — public; no credential is sent
- **Request body**: `application/json` — the `body` field
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SignupInitiated`
- **Error**: `AicontentdropComError` with `kind: "api"`, an instance of `Authentication.InitiateSignupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error"` [400] `Error` · `"error2"` [429] `Error` · `"error3"` [500] `Error` · `"error4"` [502] `Error` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Authentication.InitiateSignupRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `V1AuthRegisterRequest` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `V1AuthRegisterRequest` | `v1AuthRegisterRequestSchema` | `src/models/v1-auth-register-request.ts` |
| `SignupInitiated` | `signupInitiatedSchema` | `src/models/signup-initiated.ts` |
| `Error` | `errorSchema` | `src/models/error.ts` |

