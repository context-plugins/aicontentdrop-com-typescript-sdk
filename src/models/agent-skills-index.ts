import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { agentSkillInternalSchema, agentSkillSchema, type AgentSkill } from "./agent-skill.js";

/** Agent Skills Discovery 0.2.0 index. */
export type AgentSkillsIndex = {
  schema?: string;
  skills: AgentSkill[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const agentSkillsIndexProperties: s.Shape<AgentSkillsIndex> = {
  schema: s.optional(s.string()),
  skills: s.array(s.lazy(() => agentSkillInternalSchema)),
  _keysMap: {
    schema: "$schema",
  },
};

export const agentSkillsIndexInternalSchema: Schema<AgentSkillsIndex> = s.object<AgentSkillsIndex>(
  agentSkillsIndexProperties,
  { additionalProperties: s.json() },
);

export const agentSkillsIndexSchema: Schema<AgentSkillsIndex> = s.lazySchema(() =>
  s.object<AgentSkillsIndex>(
    {
      ...agentSkillsIndexProperties,
      schema: s.optional(s.string().check(s.url())),
      skills: s.array(s.lazy(() => agentSkillSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
