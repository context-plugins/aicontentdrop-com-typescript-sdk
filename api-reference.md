# Reference

> Source: [AicontentdropComClient](src/client.ts)

## Account

> Source: [Account](src/resources/account.ts)

<details>
<summary><code>claimAgentToken(request: Account.ClaimAgentTokenRequest, options?: RequestOptions): ApiPromise&lt;AgentTokenClaim, Account.ClaimAgentTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Trade the client_id and client_secret from registration for a new 24-hour read-scoped bearer token. Use this when a token expires rather than registering again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.claimAgentToken({
    body: { clientId: "some example string", clientSecret: "some example string" },
  });
  // TODO: Handle 'response' of type AgentTokenClaim
} catch (err) {
  // TODO: Handle 'err' of type Account.ClaimAgentTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .claimAgentToken({ body: { clientId: "some example string", clientSecret: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentTokenClaim
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AgentAuthClaimRequest](src/models/agent-auth-claim-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.claimAgentToken(request)`

- **OnSuccess**: <code>[AgentTokenClaim](src/models/agent-token-claim.ts)</code>
- **OnError**: throws <code>[Account.ClaimAgentTokenError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.claimAgentToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentTokenClaim, Account.ClaimAgentTokenError&gt;</code>, with `result.value` of type <code>[AgentTokenClaim](src/models/agent-token-claim.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAccount(options?: RequestOptions): ApiPromise&lt;V1MeResponse, Account.GetAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Identity, plan, and remaining credits for the account that owns the API key, plus the key's own name, scopes, and optional daily credit ceiling. The first call every integration should make — it verifies the key and tells you how much budget is available.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.getAccount();
  // TODO: Handle 'response' of type V1MeResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.GetAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.getAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1MeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.getAccount()`

- **OnSuccess**: <code>[V1MeResponse](src/models/v1-me-response.ts)</code>
- **OnError**: throws <code>[Account.GetAccountError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.getAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1MeResponse, Account.GetAccountError&gt;</code>, with `result.value` of type <code>[V1MeResponse](src/models/v1-me-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerAgent(request?: Account.RegisterAgentRequest, options?: RequestOptions): ApiPromise&lt;AgentRegistration, Account.RegisterAgentError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Self-registration for unattended agents (WorkOS auth.md `agent_auth`, identity type `anonymous`). Returns a client_id/client_secret and an immediately usable read-scoped bearer token. The token only raises rate limits on the public read surface — it cannot generate, spend credits, or read an account. Generation needs an `acd_live_` key created by a signed-in human.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.registerAgent();
  // TODO: Handle 'response' of type AgentRegistration
} catch (err) {
  // TODO: Handle 'err' of type Account.RegisterAgentError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account.registerAgent().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentRegistration
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AgentAuthRegisterRequest](src/models/agent-auth-register-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.registerAgent(request)`

- **OnSuccess**: <code>[AgentRegistration](src/models/agent-registration.ts)</code>
- **OnError**: throws <code>[Account.RegisterAgentError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.registerAgent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentRegistration, Account.RegisterAgentError&gt;</code>, with `result.value` of type <code>[AgentRegistration](src/models/agent-registration.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>revokeAgentToken(request: Account.RevokeAgentTokenRequest, options?: RequestOptions): ApiPromise&lt;AgentAuthRevokeResponse, Account.RevokeAgentTokenError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invalidate a read-scoped agent token immediately. Per RFC 7009, revoking an already-invalid token is a success, not an error.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.account.revokeAgentToken({ body: { token: "some example string" } });
  // TODO: Handle 'response' of type AgentAuthRevokeResponse
} catch (err) {
  // TODO: Handle 'err' of type Account.RevokeAgentTokenError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.account
  .revokeAgentToken({ body: { token: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentAuthRevokeResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AgentAuthRevokeRequest](src/models/agent-auth-revoke-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.account.revokeAgentToken(request)`

- **OnSuccess**: <code>[AgentAuthRevokeResponse](src/models/agent-auth-revoke-response.ts)</code>
- **OnError**: throws <code>[Account.RevokeAgentTokenError](src/resources/account.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.account.revokeAgentToken(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentAuthRevokeResponse, Account.RevokeAgentTokenError&gt;</code>, with `result.value` of type <code>[AgentAuthRevokeResponse](src/models/agent-auth-revoke-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Authentication

> Source: [Authentication](src/resources/authentication.ts)

<details>
<summary><code>initiateSignup(request: Authentication.InitiateSignupRequest, options?: RequestOptions): ApiPromise&lt;SignupInitiated, Authentication.InitiateSignupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends the given address a sign-in link and returns 202. The account is not usable until the human clicks it — that click is what confirms the mailbox and releases the 10 free credits, and it is the one step an agent cannot perform. There is deliberately NO password parameter: an agent should never hold a user's password. An address that already has an account gets the same response, so this cannot be used to test who is registered. Rate limited to 5 per hour per IP.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.authentication.initiateSignup({ body: { email: "person@example.com" } });
  // TODO: Handle 'response' of type SignupInitiated
} catch (err) {
  // TODO: Handle 'err' of type Authentication.InitiateSignupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.authentication
  .initiateSignup({ body: { email: "person@example.com" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SignupInitiated
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1AuthRegisterRequest](src/models/v1-auth-register-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.authentication.initiateSignup(request)`

- **OnSuccess**: <code>[SignupInitiated](src/models/signup-initiated.ts)</code>
- **OnError**: throws <code>[Authentication.InitiateSignupError](src/resources/authentication.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.authentication.initiateSignup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SignupInitiated, Authentication.InitiateSignupError&gt;</code>, with `result.value` of type <code>[SignupInitiated](src/models/signup-initiated.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Batch

> Source: [Batch](src/resources/batch.ts)

<details>
<summary><code>runBatch(request: Batch.RunBatchRequest, options?: RequestOptions): ApiPromise&lt;V1BatchResponse, Batch.RunBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Dispatches up to 20 GET operations against the public read surface and returns their results in one envelope, so an agent acting on many items does not spend one request per item.

**Reads only.** Generation is deliberately not batchable: a partial failure in a batch of money-spending calls leaves credits nobody can account for, so each generation keeps its own request and its own `Idempotency-Key`.

**Per-item status.** An operation that fails carries its own `status` and `error`; the envelope is still 200. No API key is required for the paths it accepts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.batch.runBatch({ body: { operations: [{ path: "some example string" }] } });
  // TODO: Handle 'response' of type V1BatchResponse
} catch (err) {
  // TODO: Handle 'err' of type Batch.RunBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.batch
  .runBatch({ body: { operations: [{ path: "some example string" }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1BatchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1BatchRequest](src/models/v1-batch-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.batch.runBatch(request)`

- **OnSuccess**: <code>[V1BatchResponse](src/models/v1-batch-response.ts)</code>
- **OnError**: throws <code>[Batch.RunBatchError](src/resources/batch.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.batch.runBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1BatchResponse, Batch.RunBatchError&gt;</code>, with `result.value` of type <code>[V1BatchResponse](src/models/v1-batch-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Discovery

> Source: [Discovery](src/resources/discovery.ts)

<details>
<summary><code>askNaturalLanguage(request: Discovery.AskNaturalLanguageRequest, options?: RequestOptions): ApiPromise&lt;AskResponse, Discovery.AskNaturalLanguageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Ask a natural-language question about the model catalogue or our published guides and get Schema.org-shaped JSON results. Implements the NLWeb /ask convention (github.com/microsoft/NLWeb). Read-only, no API key, keyword-routed (no LLM call), 60 requests/minute. Use it for discovery; use POST /v1/generate/video to actually generate. Set `prefer.streaming: true` (or send `Accept: text/event-stream`) for an SSE response with `start`, `result`, and `complete` events.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.askNaturalLanguage({ body: { query: "some example string" } });
  // TODO: Handle 'response' of type AskResponse
} catch (err) {
  // TODO: Handle 'err' of type Discovery.AskNaturalLanguageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery
  .askNaturalLanguage({ body: { query: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[AskRequest](src/models/ask-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.askNaturalLanguage(request)`

- **OnSuccess**: <code>[AskResponse](src/models/ask-response.ts)</code>
- **OnError**: throws <code>[Discovery.AskNaturalLanguageError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.askNaturalLanguage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AskResponse, Discovery.AskNaturalLanguageError&gt;</code>, with `result.value` of type <code>[AskResponse](src/models/ask-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>askNaturalLanguageGet(request: Discovery.AskNaturalLanguageGetRequest, options?: RequestOptions): ApiPromise&lt;AskResponse, Discovery.AskNaturalLanguageGetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Identical to POST /ask, with the question supplied as the `query` query-string parameter. Provided because some agent HTTP clients cannot send a request body on a discovery call.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.askNaturalLanguageGet({
    query: "which video models cost under 15 credits?",
  });
  // TODO: Handle 'response' of type AskResponse
} catch (err) {
  // TODO: Handle 'err' of type Discovery.AskNaturalLanguageGetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery
  .askNaturalLanguageGet({ query: "which video models cost under 15 credits?" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>query</code> | <code>string</code> | The question, in natural language |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.askNaturalLanguageGet(request)`

- **OnSuccess**: <code>[AskResponse](src/models/ask-response.ts)</code>
- **OnError**: throws <code>[Discovery.AskNaturalLanguageGetError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.askNaturalLanguageGet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AskResponse, Discovery.AskNaturalLanguageGetError&gt;</code>, with `result.value` of type <code>[AskResponse](src/models/ask-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAgentSkillsIndex(options?: RequestOptions): ApiPromise&lt;AgentSkillsIndex, Discovery.GetAgentSkillsIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Agent Skills Discovery index (v0.2.0 schema): downloadable SKILL.md guides with SHA-256 digests, covering AI video prompt craft, 30-second UGC ad scripting, and AI video model selection. Artifacts live under /agent-skills/{name}.md.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.getAgentSkillsIndex();
  // TODO: Handle 'response' of type AgentSkillsIndex
} catch (err) {
  // TODO: Handle 'err' of type Discovery.GetAgentSkillsIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.getAgentSkillsIndex().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AgentSkillsIndex
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.getAgentSkillsIndex()`

- **OnSuccess**: <code>[AgentSkillsIndex](src/models/agent-skills-index.ts)</code>
- **OnError**: throws <code>[Discovery.GetAgentSkillsIndexError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.getAgentSkillsIndex().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AgentSkillsIndex, Discovery.GetAgentSkillsIndexError&gt;</code>, with `result.value` of type <code>[AgentSkillsIndex](src/models/agent-skills-index.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getApiIndex(options?: RequestOptions): ApiPromise&lt;V1Response, Discovery.GetApiIndexError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Unauthenticated index of the /v1 surface: endpoint list, authentication scheme, documentation URL, and the MCP endpoint. The starting point for an agent that only knows the domain.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.discovery.getApiIndex();
  // TODO: Handle 'response' of type V1Response
} catch (err) {
  // TODO: Handle 'err' of type Discovery.GetApiIndexError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.discovery.getApiIndex().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1Response
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.discovery.getApiIndex()`

- **OnSuccess**: <code>[V1Response](src/models/v1-response.ts)</code>
- **OnError**: throws <code>[Discovery.GetApiIndexError](src/resources/discovery.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.discovery.getApiIndex().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1Response, Discovery.GetApiIndexError&gt;</code>, with `result.value` of type <code>[V1Response](src/models/v1-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Drops

> Source: [Drops](src/resources/drops.ts)

<details>
<summary><code>actOnDropArtifact(request: Drops.ActOnDropArtifactRequest, options?: RequestOptions): ApiPromise&lt;DropActionTaken, Drops.ActOnDropArtifactError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Run one of the actions an artifact offers in its `actions` list on GET /v1/engine/runs/{id}: for example a `try-model-…` action, which makes a finished piece again on another model. Name the artifact; the action is worked out again from the drop as it is now, so one the drop no longer offers is refused with 409 `ACTION_UNAVAILABLE`. Nothing here charges by itself: a step that costs credits is priced first and waits for POST /v1/engine/runs/{id}/approve like every other step.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.actOnDropArtifact({
    id: "00000000-0000-0000-0000-000000000000",
    actionId: "some example string",
    body: { artifactId: "some example string" },
  });
  // TODO: Handle 'response' of type DropActionTaken
} catch (err) {
  // TODO: Handle 'err' of type Drops.ActOnDropArtifactError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .actOnDropArtifact({
    id: "00000000-0000-0000-0000-000000000000",
    actionId: "some example string",
    body: { artifactId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropActionTaken
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>actionId</code> | <code>string</code> | The `id` of one entry in the artifact's `actions` list. |
| <code>body</code> | <code>[V1EngineRunsActionsRequest](src/models/v1-engine-runs-actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.actOnDropArtifact(request)`

- **OnSuccess**: <code>[DropActionTaken](src/models/drop-action-taken.ts)</code>
- **OnError**: throws <code>[Drops.ActOnDropArtifactError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.actOnDropArtifact(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropActionTaken, Drops.ActOnDropArtifactError&gt;</code>, with `result.value` of type <code>[DropActionTaken](src/models/drop-action-taken.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>analyzeReference(request: Drops.AnalyzeReferenceRequest, options?: RequestOptions): ApiPromise&lt;ReferenceReady, Drops.AnalyzeReferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Read an image or a clip the caller has the rights to into words: a summary, the shots, the cast, the look, any lines, and a reference class with a confidence. Send the file as multipart `file`, or JSON with a public https `url`; a video needs `rights`. Costs no credits; each account has a daily number of reference reads, and a 429 `analysis_cap` says when they start again. The media is never returned and never linked: it is held privately for this account while it is read, the file itself is deleted once it is read, and only the words are kept; GET /v1/engine/references/{id} reads them back. A file whose reading failed is held for the one free re-read a drop's own step may make, then deleted. An image, or a clip of up to 30 seconds, is read while the request waits (up to 55 seconds, or the `X-ACD-Reference-Wait-Ms` the caller sent) and answered 200 with the words; a reading that outlasts the wait is answered 202 `analyzing` and finishes on its own. A clip longer than 30 seconds is stored, answered 202 `analyzing` at once, and read in the background: GET /v1/engine/references/{id} reaches `ready`, or `failed` with `error_message`, by itself. A drop started from it in the meantime waits for that reading as its first step, and reads the clip itself if the background reading was lost; either way the day's read is the one this call took. The day's read is taken only when its reading starts, after the file is checked and stored: every refusal before that point (a gate, a 400, 413 or 415, a clip refused at its probe, a 503) uses none of the day's reads. To make something from it, send the first message to POST /v1/engine/chat with `brief.reference` set to `{"kind": "upload", "url": }`. POST /v1/engine/references is the same call. Four gates answer before any of the body is read, in this order: 403 `vision_unavailable` (reading references is not open on this account), 429 `analysis_cap` (no reads left today; looked at, not taken), 503 `reference_busy` with `Retry-After` (every intake place is taken), and 403 `insufficient_scope` (an API key without `canvas:write`, because a reference is stored on the account). Then the first bytes of a file or a link's body are checked against the type it was sent as, and a mismatch is 415 `unsupported_type`.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.analyzeReference({
    xAcdReferenceWaitMs: 25000,
    file: new Uint8Array(),
    rights: '{"basis":"own_work","confirmed":true}',
  });
  // TODO: Handle 'response' of type ReferenceReady
} catch (err) {
  // TODO: Handle 'err' of type Drops.AnalyzeReferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .analyzeReference({
    xAcdReferenceWaitMs: 25000,
    file: new Uint8Array(),
    rights: '{"basis":"own_work","confirmed":true}',
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReferenceReady
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAcdReferenceWaitMs?</code> | <code>number</code> | How long to hold the request for the reading of an image or a clip of up to 30 seconds, in milliseconds. Clamped to 5000-55000; without it the request waits up to 55000. When the wait ends first the answer is 202 `analyzing` and the reading finishes on its own. A clip longer than 30 seconds is answered 202 at once, whatever this says.<br>**Default**: 55000 |
| <code>file</code> | <code>FileInput</code> | The image (JPEG, PNG or WebP, up to 20 MB) or clip (MP4, MOV or WebM, up to 200 MB). One file. |
| <code>rights?</code> | <code>string</code> | The rights declaration as JSON text, `{"basis": "own_work", "confirmed": true}`, where `basis` is `own_work`, `licensed` or `permission`. Required for a video. |
| <code>context?</code> | <code>string</code> | Optional: the caller's own words about the reference. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.analyzeReference(request)`

- **OnSuccess**: <code>[ReferenceReady](src/models/reference-ready.ts)</code>
- **OnError**: throws <code>[Drops.AnalyzeReferenceError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.analyzeReference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReferenceReady, Drops.AnalyzeReferenceError&gt;</code>, with `result.value` of type <code>[ReferenceReady](src/models/reference-ready.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>answerDrop(request: Drops.AnswerDropRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.AnswerDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Answer the short questions a drop asked before it can plan, keyed by the question ids it gave. The answers are folded into the brief and the turn continues in the background, so this returns as soon as the drop has taken them rather than holding the request open; read the drop again, or attach to its stream, for what happens next.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.answerDrop({
    id: "00000000-0000-0000-0000-000000000000",
    body: { answers: { key: "some example string" } },
  });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.AnswerDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .answerDrop({
    id: "00000000-0000-0000-0000-000000000000",
    body: { answers: { key: "some example string" } },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>body</code> | <code>[V1EngineRunsAnswerRequest](src/models/v1-engine-runs-answer-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.answerDrop(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.AnswerDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.answerDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.AnswerDropError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>approveDropSpend(request: Drops.ApproveDropSpendRequest, options?: RequestOptions): ApiPromise&lt;DropApproved, Drops.ApproveDropSpendError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Answer the decision a drop is waiting on. This is the ONLY endpoint that lets a drop charge credits: pass the `task_id` and `quote_id` exactly as the drop gives them in `pending_approval`, with decision `approve` to let that one step run or `decline` to cancel it. The quote fixes the credit ceiling, credits are charged only if the step succeeds, and approving the same quote twice does nothing the second time. A quote that is not the one on the step is refused, and so is one whose price has lapsed — in that case nothing is released and the engine prices the step again by itself, so read the drop for the new `quote_id`. Approving needs an API key with the `generations:create` scope.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.approveDropSpend({
    id: "00000000-0000-0000-0000-000000000000",
    body: { taskId: "00000000-0000-0000-0000-000000000000", quoteId: "some example string" },
  });
  // TODO: Handle 'response' of type DropApproved
} catch (err) {
  // TODO: Handle 'err' of type Drops.ApproveDropSpendError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .approveDropSpend({
    id: "00000000-0000-0000-0000-000000000000",
    body: { taskId: "00000000-0000-0000-0000-000000000000", quoteId: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropApproved
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>body</code> | <code>[V1EngineRunsApproveRequest](src/models/v1-engine-runs-approve-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.approveDropSpend(request)`

- **OnSuccess**: <code>[DropApproved](src/models/drop-approved.ts)</code>
- **OnError**: throws <code>[Drops.ApproveDropSpendError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.approveDropSpend(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropApproved, Drops.ApproveDropSpendError&gt;</code>, with `result.value` of type <code>[DropApproved](src/models/drop-approved.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>askDrop(request: Drops.AskDropRequest, options?: RequestOptions): ApiPromise&lt;DropTurn, Drops.AskDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Say the next thing to a drop and get its answer with everything it has made. This is the only verb the drop needs: research, concepts, a storyboard, a board, a render or a scheduled post are all asked for in words, and the engine picks the phase itself. Without a `run_id` a new drop is started from the message. Asking costs no credits; starting a drop this way needs the Professional plan or higher (402 `PLAN_REQUIRED`), every message is counted per account per day (429 `DAILY_LIMIT`), and a step that would charge stops for POST /v1/engine/runs/{id}/approve and shows up as `pending_approval`. Send `Accept: application/json` for one settled turn; the default is a stream (see the tag description). A turn that outlives the wait comes back 202 as still working and keeps going; send `X-ACD-Wait-Ms` to be answered inside your own client's timeout, then follow the drop with GET /v1/engine/runs/{id}. To start from a reference, read it first with POST /v1/engine/analyze, then send the first message with `brief.reference: {"kind": "upload", "url": }`; add `brief.reference_class` to choose the class yourself. The drop takes the reading as its first step, at no charge; sending `brief.reference_facts` (the `facts` it answered) skips that step. Both `brief.reference_class` and `brief.reference_facts` are dropped while reference reading is off for the account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.askDrop({
    xAcdWaitMs: 40000,
    body: { message: "some example string" },
  });
  // TODO: Handle 'response' of type DropTurn
} catch (err) {
  // TODO: Handle 'err' of type Drops.AskDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .askDrop({ xAcdWaitMs: 40000, body: { message: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropTurn
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAcdWaitMs?</code> | <code>number</code> | With `Accept: application/json`, how long to hold the request for the turn to settle, in milliseconds counted from when the request arrives. Clamped to 5000-110000; without it the route holds a turn for 110 seconds. When the wait ends first the answer is 202 and the turn keeps going; nothing is cancelled. Ignored on a stream. |
| <code>body</code> | <code>[V1EngineChatRequest](src/models/v1-engine-chat-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.askDrop(request)`

- **OnSuccess**: <code>[DropTurn](src/models/drop-turn.ts)</code>
- **OnError**: throws <code>[Drops.AskDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.askDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropTurn, Drops.AskDropError&gt;</code>, with `result.value` of type <code>[DropTurn](src/models/drop-turn.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createReference(request: Drops.CreateReferenceRequest, options?: RequestOptions): ApiPromise&lt;ReferenceReady, Drops.CreateReferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The same call as POST /v1/engine/analyze (analyzeReference), under the resource name that GET /v1/engine/references/{id} reads back. Both take the same body and give the same answers: an image or a clip the caller has the rights to, read into words at no credit cost, with the media never returned; the file itself is deleted once it is read, and only the words are kept.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.createReference({
    xAcdReferenceWaitMs: 25000,
    file: new Uint8Array(),
    rights: '{"basis":"own_work","confirmed":true}',
  });
  // TODO: Handle 'response' of type ReferenceReady
} catch (err) {
  // TODO: Handle 'err' of type Drops.CreateReferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .createReference({
    xAcdReferenceWaitMs: 25000,
    file: new Uint8Array(),
    rights: '{"basis":"own_work","confirmed":true}',
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReferenceReady
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAcdReferenceWaitMs?</code> | <code>number</code> | How long to hold the request for the reading of an image or a clip of up to 30 seconds, in milliseconds. Clamped to 5000-55000; without it the request waits up to 55000. When the wait ends first the answer is 202 `analyzing` and the reading finishes on its own. A clip longer than 30 seconds is answered 202 at once, whatever this says.<br>**Default**: 55000 |
| <code>file</code> | <code>FileInput</code> | The image (JPEG, PNG or WebP, up to 20 MB) or clip (MP4, MOV or WebM, up to 200 MB). One file. |
| <code>rights?</code> | <code>string</code> | The rights declaration as JSON text, `{"basis": "own_work", "confirmed": true}`, where `basis` is `own_work`, `licensed` or `permission`. Required for a video. |
| <code>context?</code> | <code>string</code> | Optional: the caller's own words about the reference. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.createReference(request)`

- **OnSuccess**: <code>[ReferenceReady](src/models/reference-ready.ts)</code>
- **OnError**: throws <code>[Drops.CreateReferenceError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.createReference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReferenceReady, Drops.CreateReferenceError&gt;</code>, with `result.value` of type <code>[ReferenceReady](src/models/reference-ready.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDrop(request: Drops.DeleteDropRequest, options?: RequestOptions): ApiPromise&lt;DropDeleted, Drops.DeleteDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Delete one drop and its transcript. Artifacts already delivered elsewhere — a board, a finished render — are not touched. Credits already charged are not affected either; there is nothing to give back, because a step only charges once it has succeeded. A drop with a paid episode or recreation still running is refused with 409 `EPISODE_IN_PROGRESS` or `RECREATION_IN_PROGRESS`: stop it first, then delete it once that has ended.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.deleteDrop({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type DropDeleted
} catch (err) {
  // TODO: Handle 'err' of type Drops.DeleteDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.deleteDrop({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropDeleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.deleteDrop(request)`

- **OnSuccess**: <code>[DropDeleted](src/models/drop-deleted.ts)</code>
- **OnError**: throws <code>[Drops.DeleteDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.deleteDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropDeleted, Drops.DeleteDropError&gt;</code>, with `result.value` of type <code>[DropDeleted](src/models/drop-deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDrop(request: Drops.GetDropRequest, options?: RequestOptions): ApiPromise&lt;DropDetail, Drops.GetDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Read one drop in full: its phase and status, everything it has made keyed by kind, the decision it is waiting on if any, its board link, and its own narration of the work. Costs no credits. Call this to poll while a drop is running — the decision it is waiting on is the `waiting_approval` task in `tasks` together with its quote in `run.entities.quotes`. Each finished video, image or ad may carry `review` (a score, a verdict, reasons and notes) and, on this read only, the `actions` it offers; a retry the review proposed is a `waiting_approval` task whose `retry_of` names the step it makes again. The brief at `run.entities.brief.current` carries what a reference showed (`reference_class`, `reference_facts`) and the Director's notes the drop planned with (`director_notes`).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.getDrop({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type DropDetail
} catch (err) {
  // TODO: Handle 'err' of type Drops.GetDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.getDrop({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropDetail
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.getDrop(request)`

- **OnSuccess**: <code>[DropDetail](src/models/drop-detail.ts)</code>
- **OnError**: throws <code>[Drops.GetDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.getDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropDetail, Drops.GetDropError&gt;</code>, with `result.value` of type <code>[DropDetail](src/models/drop-detail.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getReference(request: Drops.GetReferenceRequest, options?: RequestOptions): ApiPromise&lt;ReferenceRead, Drops.GetReferenceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Read what was seen in one stored reference, in words only: its kind, whether the reading is still going (`analyzing`), done (`ready`) or did not finish (`failed`, with `error_message`), the reference class with its confidence, and the facts. The media itself is never returned (the file itself is deleted once it is read, and only the words are kept), and only the account that stored it can read it. Costs no credits. After a 202 from POST /v1/engine/analyze, poll it every 5 seconds: the reading finishes in the background, a clip longer than 30 seconds included, and the status reaches `ready` or `failed` by itself.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.getReference({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type ReferenceRead
} catch (err) {
  // TODO: Handle 'err' of type Drops.GetReferenceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.getReference({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ReferenceRead
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The `reference_id` from POST /v1/engine/analyze. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.getReference(request)`

- **OnSuccess**: <code>[ReferenceRead](src/models/reference-read.ts)</code>
- **OnError**: throws <code>[Drops.GetReferenceError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.getReference(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ReferenceRead, Drops.GetReferenceError&gt;</code>, with `result.value` of type <code>[ReferenceRead](src/models/reference-read.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>interjectDrop(request: Drops.InterjectDropRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.InterjectDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Add a line to a drop that is already working, to steer the step in flight instead of waiting for it to finish. It is recorded on the transcript for the next turn to read rather than written to the drop, so it never fights the work in progress. A drop that has finished takes no more lines.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.interjectDrop({
    id: "00000000-0000-0000-0000-000000000000",
    body: { text: "some example string" },
  });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.InterjectDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .interjectDrop({ id: "00000000-0000-0000-0000-000000000000", body: { text: "some example string" } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>body</code> | <code>[V1EngineRunsInterjectRequest](src/models/v1-engine-runs-interject-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.interjectDrop(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.InterjectDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.interjectDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.InterjectDropError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDrops(request?: Drops.ListDropsRequest, options?: RequestOptions): ApiPromise&lt;DropList, Drops.ListDropsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List the account's drops, newest first: id, title, goal, phase, status, credits charged so far and the board each one builds on. Costs no credits. Start here to pick up a drop from an earlier session.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.listDrops();
  // TODO: Handle 'response' of type DropList
} catch (err) {
  // TODO: Handle 'err' of type Drops.ListDropsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.listDrops().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropList
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | How many to return, 1-100. Defaults to the server's page size. |
| <code>before?</code> | <code>Date</code> (date-time) | Return drops updated before this timestamp, for paging. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.listDrops(request)`

- **OnSuccess**: <code>[DropList](src/models/drop-list.ts)</code>
- **OnError**: throws <code>[Drops.ListDropsError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.listDrops(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropList, Drops.ListDropsError&gt;</code>, with `result.value` of type <code>[DropList](src/models/drop-list.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listLanes(options?: RequestOptions): ApiPromise&lt;DropLanes, Drops.ListLanesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List every recipe a drop can follow, as this account may use it today: its name, whether it is open, why not when it is closed, and the running times it serves. The same answer says whether this account may start drops at all, and which optional parts are on for it: `features.reference_intake` (POST /v1/engine/analyze answers) and `features.judge` (finished pieces are reviewed). Costs no credits and grants nothing: every write checks again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.listLanes();
  // TODO: Handle 'response' of type DropLanes
} catch (err) {
  // TODO: Handle 'err' of type Drops.ListLanesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.listLanes().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropLanes
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.listLanes()`

- **OnSuccess**: <code>[DropLanes](src/models/drop-lanes.ts)</code>
- **OnError**: throws <code>[Drops.ListLanesError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.listLanes().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropLanes, Drops.ListLanesError&gt;</code>, with `result.value` of type <code>[DropLanes](src/models/drop-lanes.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>proposeDrop(request: Drops.ProposeDropRequest, options?: RequestOptions): ApiPromise&lt;DropProposal, Drops.ProposeDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Read one pasted product page and propose the fields a drop would start from. No drop is created and no credits move: the answer is a proposal to edit and then start from, so a wrong link leaves nothing behind. `confidence` carries a number for every field that was judged, including the ones that did not clear their threshold — a field with a number and no value means the page was read and no option won. A browser can ask for the same answer as `text/event-stream` (named events `live`, `proposal`, `refused`); without that Accept the answer is this JSON.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.proposeDrop({ body: { url: "https://example.com" } });
  // TODO: Handle 'response' of type DropProposal
} catch (err) {
  // TODO: Handle 'err' of type Drops.ProposeDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.proposeDrop({ body: { url: "https://example.com" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropProposal
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1EngineRunsProposeRequest](src/models/v1-engine-runs-propose-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.proposeDrop(request)`

- **OnSuccess**: <code>[DropProposal](src/models/drop-proposal.ts)</code>
- **OnError**: throws <code>[Drops.ProposeDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.proposeDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropProposal, Drops.ProposeDropError&gt;</code>, with `result.value` of type <code>[DropProposal](src/models/drop-proposal.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setReferenceClass(request: Drops.SetReferenceClassRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.SetReferenceClassError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change the reference class of a drop made from a reference, when the reading got it wrong. It is written on the drop's brief and steers what is planned next; the facts stay as they were read and nothing already made changes. Costs no credits. While reading references is not open on this account it answers 403 `vision_unavailable` before the body is read, and nothing changes.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.setReferenceClass({
    id: "00000000-0000-0000-0000-000000000000",
    body: { referenceClass: ReferenceClass.CelAnime },
  });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.SetReferenceClassError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .setReferenceClass({
    id: "00000000-0000-0000-0000-000000000000",
    body: { referenceClass: ReferenceClass.CelAnime },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>body</code> | <code>[V1EngineRunsReferenceClassRequest](src/models/v1-engine-runs-reference-class-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.setReferenceClass(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.SetReferenceClassError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.setReferenceClass(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.SetReferenceClassError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>shareDrop(request: Drops.ShareDropRequest, options?: RequestOptions): ApiPromise&lt;DropShare, Drops.ShareDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Turn one drop into a page anyone holding the link can read. The token is the only authorisation on that page, which is why it is not the drop's id. Idempotent on purpose: asking twice returns the same link rather than retiring the one already sent. The page itself is never indexed and never cached. The page carries what the drop made, each piece's score and the Director's notes; of a reference, only where the material came from, never the reference's class or its facts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.shareDrop({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type DropShare
} catch (err) {
  // TODO: Handle 'err' of type Drops.ShareDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.shareDrop({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropShare
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.shareDrop(request)`

- **OnSuccess**: <code>[DropShare](src/models/drop-share.ts)</code>
- **OnError**: throws <code>[Drops.ShareDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.shareDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropShare, Drops.ShareDropError&gt;</code>, with `result.value` of type <code>[DropShare](src/models/drop-share.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startDrop(request: Drops.StartDropRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.StartDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Open a drop: one piece of work that can carry a brief from research through concepts, a plan, generation and assembly. Give it the goal in a sentence. Starting one only opens it and costs no credits: nothing is planned until the brief is sent to POST /v1/engine/chat with this drop's `run_id`, which begins the planning. Opening a drop needs the Professional plan or higher (402 `PLAN_REQUIRED`) and is counted per account per day (429 `DAILY_LIMIT`). The drop may ask clarifying questions before it plans, and every step that would charge credits waits for POST /v1/engine/runs/{id}/approve. This endpoint takes no brief and is unchanged by the reference flow: to start from a reference, send the first message to POST /v1/engine/chat with `brief.reference` instead.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.startDrop({ body: { goal: "some example string" } });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.StartDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.startDrop({ body: { goal: "some example string" } }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1EngineRunsRequest](src/models/v1-engine-runs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.startDrop(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.StartDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.startDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.StartDropError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopDrop(request: Drops.StopDropRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.StopDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stop a drop and cancel everything it has not started. A step already in flight is left to finish rather than killed: it records what it made, and it is the only thing that can still charge, once and only if it succeeds. Nothing else on the drop starts after this. Stop never answers 409; when the drop is too busy to stop it answers 503 `STOP_BUSY` with nothing cancelled, and pressing Stop again a second later works.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.stopDrop({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.StopDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.stopDrop({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.stopDrop(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.StopDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.stopDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.StopDropError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unshareDrop(request: Drops.UnshareDropRequest, options?: RequestOptions): ApiPromise&lt;DropDeleted, Drops.UnshareDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Revoke the public link. This deletes the address rather than a permission, so a link someone kept resolves to exactly the same answer as a token that was never minted.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.unshareDrop({ id: "00000000-0000-0000-0000-000000000000" });
  // TODO: Handle 'response' of type DropDeleted
} catch (err) {
  // TODO: Handle 'err' of type Drops.UnshareDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops.unshareDrop({ id: "00000000-0000-0000-0000-000000000000" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropDeleted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.unshareDrop(request)`

- **OnSuccess**: <code>[DropDeleted](src/models/drop-deleted.ts)</code>
- **OnError**: throws <code>[Drops.UnshareDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.unshareDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropDeleted, Drops.UnshareDropError&gt;</code>, with `result.value` of type <code>[DropDeleted](src/models/drop-deleted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDrop(request: Drops.UpdateDropRequest, options?: RequestOptions): ApiPromise&lt;DropRunEnvelope, Drops.UpdateDropError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Change a drop's title or its credit ceiling. `revision` is required and must be the one the drop currently carries, so two writers cannot silently overwrite each other. Raising `budget_credits` also puts back the steps the old ceiling was holding: they are priced and judged again against the new number on the next claim, which grants nothing by itself.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.drops.updateDrop({
    id: "00000000-0000-0000-0000-000000000000",
    body: { revision: 1 },
  });
  // TODO: Handle 'response' of type DropRunEnvelope
} catch (err) {
  // TODO: Handle 'err' of type Drops.UpdateDropError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.drops
  .updateDrop({ id: "00000000-0000-0000-0000-000000000000", body: { revision: 1 } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DropRunEnvelope
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | The drop's id, from POST /v1/engine/runs or GET /v1/engine/runs. |
| <code>body</code> | <code>[V1EngineRunsRequestUpdateDrop](src/models/v1-engine-runs-request-update-drop.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.drops.updateDrop(request)`

- **OnSuccess**: <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: throws <code>[Drops.UpdateDropError](src/resources/drops.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.drops.updateDrop(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DropRunEnvelope, Drops.UpdateDropError&gt;</code>, with `result.value` of type <code>[DropRunEnvelope](src/models/drop-run-envelope.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Generation

> Source: [Generation](src/resources/generation.ts)

<details>
<summary><code>generateImage(request: Generation.GenerateImageRequest, options?: RequestOptions): ApiPromise&lt;GenerationAccepted, Generation.GenerateImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Generates an image. Same authentication, billing, and error conventions as video generation. Model IDs come from GET /v1/models?type=image.

**Async contract:** returns 202 with a `Location` header pointing at the poll URL; poll every ~5 seconds until `status` is `completed` or `failed`. **Idempotency:** send `Idempotency-Key` so a retry cannot double-charge. **Sandbox:** send `X-Sandbox: true` to rehearse without spending credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.generation.generateImage({
    xSandbox: XSandbox.True,
    idempotencyKey: "9f1c2b7e-0f2a-4e0b-9a1e-3c9f5d2b7a10",
    body: { prompt: "some example string" },
  });
  // TODO: Handle 'response' of type GenerationAccepted
} catch (err) {
  // TODO: Handle 'err' of type Generation.GenerateImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generation
  .generateImage({
    xSandbox: XSandbox.True,
    idempotencyKey: "9f1c2b7e-0f2a-4e0b-9a1e-3c9f5d2b7a10",
    body: { prompt: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerationAccepted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sandbox?</code> | <code>[Sandbox](src/models/sandbox.ts)</code> | Query-parameter form of the X-Sandbox header, for clients that cannot set headers. |
| <code>xSandbox?</code> | <code>[XSandbox](src/models/xsandbox.ts)</code> | Send `true` to rehearse this call. Returns a synthetic completed generation: no provider call, no credits, no history row. Validation still runs. Works without an API key, so the response shape is observable before a credential exists. Documented at https://aicontentdrop.com/docs/sandbox. |
| <code>idempotencyKey?</code> | <code>string</code> | Client-generated key (max 200 characters). A retry with the same key returns the FIRST response instead of starting a second generation. The same key with a different body is a 409. Keys are retained 24 hours. |
| <code>body</code> | <code>[V1GenerateImageRequest](src/models/v1-generate-image-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generation.generateImage(request)`

- **OnSuccess**: <code>[GenerationAccepted](src/models/generation-accepted.ts)</code>
- **OnError**: throws <code>[Generation.GenerateImageError](src/resources/generation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generation.generateImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerationAccepted, Generation.GenerateImageError&gt;</code>, with `result.value` of type <code>[GenerationAccepted](src/models/generation-accepted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>generateVideo(request: Generation.GenerateVideoRequest, options?: RequestOptions): ApiPromise&lt;GenerationAccepted, Generation.GenerateVideoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Submits a video generation and returns immediately with status `generating`. Poll GET /v1/videos/{id} (every ~5 seconds) until status is `completed` (video_url populated) or `failed`. Credits are deducted only on success. This endpoint shares its implementation with the website, so safety checks, model fallback, and credit accounting are identical; its error shape is `{"error": ""}`.

**Async contract:** returns 202 with a `Location` header pointing at the poll URL; poll every ~5 seconds until `status` is `completed` or `failed`. **Idempotency:** send `Idempotency-Key` so a retry cannot double-charge. **Sandbox:** send `X-Sandbox: true` to rehearse without spending credits.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.generation.generateVideo({
    xSandbox: XSandbox.True,
    idempotencyKey: "9f1c2b7e-0f2a-4e0b-9a1e-3c9f5d2b7a10",
    body: { prompt: "some example string" },
  });
  // TODO: Handle 'response' of type GenerationAccepted
} catch (err) {
  // TODO: Handle 'err' of type Generation.GenerateVideoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generation
  .generateVideo({
    xSandbox: XSandbox.True,
    idempotencyKey: "9f1c2b7e-0f2a-4e0b-9a1e-3c9f5d2b7a10",
    body: { prompt: "some example string" },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GenerationAccepted
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sandbox?</code> | <code>[Sandbox](src/models/sandbox.ts)</code> | Query-parameter form of the X-Sandbox header, for clients that cannot set headers. |
| <code>xSandbox?</code> | <code>[XSandbox](src/models/xsandbox.ts)</code> | Send `true` to rehearse this call. Returns a synthetic completed generation: no provider call, no credits, no history row. Validation still runs. Works without an API key, so the response shape is observable before a credential exists. Documented at https://aicontentdrop.com/docs/sandbox. |
| <code>idempotencyKey?</code> | <code>string</code> | Client-generated key (max 200 characters). A retry with the same key returns the FIRST response instead of starting a second generation. The same key with a different body is a 409. Keys are retained 24 hours. |
| <code>body</code> | <code>[V1GenerateVideoRequest](src/models/v1-generate-video-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generation.generateVideo(request)`

- **OnSuccess**: <code>[GenerationAccepted](src/models/generation-accepted.ts)</code>
- **OnError**: throws <code>[Generation.GenerateVideoError](src/resources/generation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generation.generateVideo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GenerationAccepted, Generation.GenerateVideoError&gt;</code>, with `result.value` of type <code>[GenerationAccepted](src/models/generation-accepted.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getVideo(request: Generation.GetVideoRequest, options?: RequestOptions): ApiPromise&lt;Video, Generation.GetVideoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The polling half of submit-and-poll. status moves generating → completed (video_url populated) or → failed (error_message populated). Videos owned by other accounts read as 404.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.generation.getVideo({ id: "some example string" });
  // TODO: Handle 'response' of type Video
} catch (err) {
  // TODO: Handle 'err' of type Generation.GetVideoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generation.getVideo({ id: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Video
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generation.getVideo(request)`

- **OnSuccess**: <code>[Video](src/models/video.ts)</code>
- **OnError**: throws <code>[Generation.GetVideoError](src/resources/generation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generation.getVideo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Video, Generation.GetVideoError&gt;</code>, with `result.value` of type <code>[Video](src/models/video.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listVideos(request?: Generation.ListVideosRequest, options?: RequestOptions): ApiPromise&lt;V1VideosResponse, Generation.ListVideosError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Recent video generations for the account, newest first. Page by following `next_cursor` until it is null.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.generation.listVideos();
  // TODO: Handle 'response' of type V1VideosResponse
} catch (err) {
  // TODO: Handle 'err' of type Generation.ListVideosError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.generation.listVideos().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1VideosResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>limit?</code> | <code>number</code> | -<br>**Default**: 20 |
| <code>cursor?</code> | <code>string</code> | Opaque cursor from a previous response`s `next_cursor`. Preferred over offset: stable while the list grows. |
| <code>offset?</code> | <code>number</code> | Legacy offset paging. Kept for existing clients; prefer `cursor`, which does not skip or duplicate rows when new generations arrive mid-scan.<br>**Default**: 0 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.generation.listVideos(request)`

- **OnSuccess**: <code>[V1VideosResponse](src/models/v1-videos-response.ts)</code>
- **OnError**: throws <code>[Generation.ListVideosError](src/resources/generation.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.generation.listVideos(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1VideosResponse, Generation.ListVideosError&gt;</code>, with `result.value` of type <code>[V1VideosResponse](src/models/v1-videos-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Models

> Source: [Models](src/resources/models.ts)

<details>
<summary><code>estimateCostBatch(request: Models.EstimateCostBatchRequest, options?: RequestOptions): ApiPromise&lt;V1ModelsCostResponseEstimateCostBatch, Models.EstimateCostBatchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Quote up to 50 model/quantity pairs in one request. Read-only — it never starts a generation. An agent planning a batch would otherwise loop the single-model endpoint and spend its rate-limit budget on arithmetic. A bad line returns a per-item error instead of failing the whole batch.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.models.estimateCostBatch({
    body: { items: [{ modelId: "some example string" }] },
  });
  // TODO: Handle 'response' of type V1ModelsCostResponseEstimateCostBatch
} catch (err) {
  // TODO: Handle 'err' of type Models.EstimateCostBatchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models
  .estimateCostBatch({ body: { items: [{ modelId: "some example string" }] } })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1ModelsCostResponseEstimateCostBatch
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body</code> | <code>[V1ModelsCostRequest](src/models/v1-models-cost-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.estimateCostBatch(request)`

- **OnSuccess**: <code>[V1ModelsCostResponseEstimateCostBatch](src/models/v1-models-cost-response-estimate-cost-batch.ts)</code>
- **OnError**: throws <code>[Models.EstimateCostBatchError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.estimateCostBatch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1ModelsCostResponseEstimateCostBatch, Models.EstimateCostBatchError&gt;</code>, with `result.value` of type <code>[V1ModelsCostResponseEstimateCostBatch](src/models/v1-models-cost-response-estimate-cost-batch.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>estimateModelCost(request: Models.EstimateModelCostRequest, options?: RequestOptions): ApiPromise&lt;V1ModelsCostResponse, Models.EstimateModelCostError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Quote the credit cost of one or more generations with a model before committing. Dashed IDs are normalized to underscores. No API key required; sending one is accepted and simply identifies the caller.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.models.estimateModelCost({ id: "kling_3_0" });
  // TODO: Handle 'response' of type V1ModelsCostResponse
} catch (err) {
  // TODO: Handle 'err' of type Models.EstimateModelCostError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models.estimateModelCost({ id: "kling_3_0" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1ModelsCostResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>id</code> | <code>string</code> | Model ID, e.g. kling_3_0 |
| <code>quantity?</code> | <code>number</code> | Number of generations to quote<br>**Default**: 1 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.estimateModelCost(request)`

- **OnSuccess**: <code>[V1ModelsCostResponse](src/models/v1-models-cost-response.ts)</code>
- **OnError**: throws <code>[Models.EstimateModelCostError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.estimateModelCost(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1ModelsCostResponse, Models.EstimateModelCostError&gt;</code>, with `result.value` of type <code>[V1ModelsCostResponse](src/models/v1-models-cost-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listModels(request?: Models.ListModelsRequest, options?: RequestOptions): ApiPromise&lt;V1ModelsResponse, Models.ListModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Every generation model available on the platform with its flat per-generation credit cost. Model IDs use underscores (e.g. `kling_3_0`, `veo_3_fast`); dashed forms are accepted everywhere and normalized. No API key required; sending one is accepted and simply identifies the caller.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.models.listModels();
  // TODO: Handle 'response' of type V1ModelsResponse
} catch (err) {
  // TODO: Handle 'err' of type Models.ListModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models.listModels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type V1ModelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>type?</code> | <code>[Type](src/models/type.ts)</code> | Catalogue to list<br>**Default**: "video" |
| <code>maxCredits?</code> | <code>number</code> | Only models costing at most this many credits per generation |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.listModels(request)`

- **OnSuccess**: <code>[V1ModelsResponse](src/models/v1-models-response.ts)</code>
- **OnError**: throws <code>[Models.ListModelsError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.listModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;V1ModelsResponse, Models.ListModelsError&gt;</code>, with `result.value` of type <code>[V1ModelsResponse](src/models/v1-models-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPlans(options?: RequestOptions): ApiPromise&lt;Plans, Models.ListPlansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Subscription plans with their monthly price and credit allocation, the one-time top-up packs, and the free tier, derived from the same constants checkout bills against. No API key required. Use this instead of scraping the pricing page, and /v1/models for what a credit buys on each model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.models.listPlans();
  // TODO: Handle 'response' of type Plans
} catch (err) {
  // TODO: Handle 'err' of type Models.ListPlansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.models.listPlans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Plans
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.models.listPlans()`

- **OnSuccess**: <code>[Plans](src/models/plans.ts)</code>
- **OnError**: throws <code>[Models.ListPlansError](src/resources/models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.models.listPlans().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Plans, Models.ListPlansError&gt;</code>, with `result.value` of type <code>[Plans](src/models/plans.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AicontentdropComError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

