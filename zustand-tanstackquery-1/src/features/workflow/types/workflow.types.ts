export type WorkflowNodeType = "trigger" | "action";

export interface WorkflowNode {
  id: string;
  name: string;
  type: WorkflowNodeType;
}

export interface WorkflowDefinition {
  id: string;
  name: string;
  version: number;
  nodes: WorkflowNode[];
}
