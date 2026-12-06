import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * While a research step reads its source pages live: the path of this site's own frames route for
 * that view. Null once the reading is over.
 */
export type Live = {
  framesPath: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const liveSchema: Schema<Live> = s.object<Live>(
  {
    framesPath: s.string(),
    _keysMap: {
      framesPath: "frames_path",
    },
  },
  { additionalProperties: s.json() },
);
