import type { SecretProvider } from "./core/auth/credentials.js";
import type { CoreClientOptions } from "./core/client-options.js";

export type ClientOptions = SdkClientOptions & CoreClientOptions;

type SdkClientOptions = ServerOptions & {
  /**
   * API key created at https://aicontentdrop.com/settings/integrations (any account, free tier
   * included). Sent as `Authorization: Bearer acd_live_…`. Keys are shown once at creation and may
   * carry a daily credit ceiling.
   *
   * @remarks
   * Unset, it is read from `AICONTENTDROP_COM_API_KEY_AUTH`.
   */
  readonly apiKeyAuth?: SecretProvider | undefined;
};

type ServerOptions = {
  /** Production */
  readonly serverOptions?: {
    baseUrl?: string;
  };
};
