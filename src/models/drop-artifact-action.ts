import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { behaviorSchema, type Behavior } from "./behavior.js";

/**
 * One thing that can be done to an artifact, offered by the drop as it stands now. Send it with
 * POST /v1/engine/runs/{id}/actions/{actionId}. None charges by itself: a step that costs credits
 * is priced first and waits for approval like every other step.
 */
export type DropArtifactAction = {
  /** The `actionId` to send, e.g. `try-model-…` to make a finished piece again on another model. */
  id: string;
  /** What a person reads on the control. */
  label: string;
  /** What it costs, in words, before it is priced. */
  creditLabel: string;
  /**
   * `queue` adds a step, `edit_brief` changes the brief and lays the board out again, `requeue`
   * makes an existing piece again.
   */
  behavior: Behavior;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dropArtifactActionSchema: Schema<DropArtifactAction> = s.object<DropArtifactAction>(
  {
    id: s.string(),
    label: s.string(),
    creditLabel: s.string(),
    behavior: behaviorSchema,
  },
  { additionalProperties: s.json() },
);
