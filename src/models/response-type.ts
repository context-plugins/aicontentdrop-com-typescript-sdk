import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Which answer set the query was routed to */
export const ResponseType = {
  ModelCatalogue: "model_catalogue",
  Articles: "articles",
} as const;
export type ResponseType = (typeof ResponseType)[keyof typeof ResponseType] | (string & {});

export const responseTypeSchema: EnumSchema<ResponseType> = s.enumOf<ResponseType>(ResponseType);
