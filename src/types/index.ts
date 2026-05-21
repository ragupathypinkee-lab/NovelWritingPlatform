export interface Stage {
  id: number;
  name: string;
  title: string;
  description: string;
  systemInstruction: {
    positioning: {
      name: string;
      task: string;
    };
    capabilities: string[];
    knowledge: string[];
    constraints: string[];
  };
  prompts: Prompt[];
}

export interface Prompt {
  id: string;
  stageId: number;
  name: string;
  purpose: string;
  systemInstruction?: string;
  userTemplate?: string;
  exampleInput?: string;
  exampleOutput?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
}
