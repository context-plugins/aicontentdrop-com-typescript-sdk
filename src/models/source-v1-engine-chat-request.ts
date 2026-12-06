import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which surface opened the drop. Provenance only; nothing branches on it. */
export const SourceV1EngineChatRequest = {
  Url: "url",
  EmbedVideoStudio: "embed:video-studio",
  EmbedImages: "embed:images",
  EmbedMarketplace: "embed:marketplace",
} as const;
export type SourceV1EngineChatRequest =
  | (typeof SourceV1EngineChatRequest)[keyof typeof SourceV1EngineChatRequest]
  | (string & {});

export const sourceV1EngineChatRequestSchema: EnumSchema<SourceV1EngineChatRequest> =
  s.enumOf<SourceV1EngineChatRequest>(SourceV1EngineChatRequest);
