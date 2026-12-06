import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AgentSkill = {
  name: string;
  /** @default "skill-md" */
  type?: "skill-md";
  description: string;
  url: string;
  /** sha256:… of the skill document, so a client can cache and detect changes. */
  digest?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentSkillProperties: s.Shape<AgentSkill> = {
  name: s.string(),
  type: s.defaulted(s.literal("skill-md"), "skill-md"),
  description: s.string(),
  url: s.string(),
  digest: s.optional(s.string()),
};

export const agentSkillInternalSchema: Schema<AgentSkill> = s.object<AgentSkill>(agentSkillProperties, {
  additionalProperties: s.json(),
});

export const agentSkillSchema: Schema<AgentSkill> = s.lazySchema(() =>
  s.object<AgentSkill>(
    {
      ...agentSkillProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
