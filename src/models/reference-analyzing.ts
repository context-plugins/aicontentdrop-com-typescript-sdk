import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindImageSchema, type KindImage } from "./kind-image.js";

/**
 * The reference was stored and its reading goes on in the background: a clip longer than 30
 * seconds, or an image or short clip whose reading outlasted the wait. GET
 * /v1/engine/references/{id} reaches `ready`, or `failed` with `error_message`, by itself.
 * `reference_url` can go into a brief already: a drop started from it waits for the reading, and
 * reads the reference itself if the background reading was lost.
 */
export type ReferenceAnalyzing = {
  referenceId: string;
  kind: KindImage;
  /** The same handle a ready answer carries. */
  referenceUrl: string;
  /** @default "analyzing" */
  status?: "analyzing";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const referenceAnalyzingProperties: s.Shape<ReferenceAnalyzing> = {
  referenceId: s.string(),
  kind: kindImageSchema,
  referenceUrl: s.string(),
  status: s.defaulted(s.literal("analyzing"), "analyzing"),
  _keysMap: {
    referenceId: "reference_id",
    referenceUrl: "reference_url",
  },
};

export const referenceAnalyzingInternalSchema: Schema<ReferenceAnalyzing> = s.object<ReferenceAnalyzing>(
  referenceAnalyzingProperties,
  { additionalProperties: s.json() },
);

export const referenceAnalyzingSchema: Schema<ReferenceAnalyzing> = s.lazySchema(() =>
  s.object<ReferenceAnalyzing>(
    {
      ...referenceAnalyzingProperties,
      referenceUrl: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
