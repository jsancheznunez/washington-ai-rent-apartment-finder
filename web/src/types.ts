export type Agent = {
  name: string;
  id: string;
  title: string;
  firstName: string;
  voice: string;
  workingStyle: string;
  job: string;
  description: string;
  group: string;
  model: string;
  modelId: string;
  skills: string[];
  knowledgeFiles: string[];
};

export type PanelStep = {
  name: string;
  question: string;
  answer: string;
  status: "pending" | "streaming" | "done" | "error";
};

export type Message = {
  role: "user" | "assistant";
  content: string;
  /** Agent that answered (for display). */
  agent?: string;
  servedBy?: string;
  error?: string;
  /** Team mode: routing note and each expert's answer. */
  routing?: string;
  panel?: PanelStep[];
  pending?: boolean;
};

export const TEAM = "__team__";
export const SEARCH = "__search__";
