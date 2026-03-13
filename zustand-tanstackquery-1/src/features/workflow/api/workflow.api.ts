import type {
  WorkflowDefinition,
  WorkflowNode,
} from "@/features/workflow/types/workflow.types";

const API_BASE_URL = "http://localhost:4000/api";

export async function getWorkflow(
  workflowId: string,
): Promise<WorkflowDefinition> {
  const response = await fetch(`${API_BASE_URL}/workflows/${workflowId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch workflow");
  }

  return response.json();
}

export interface SaveWorkflowInput {
  id: string;
  name: string;
  nodes: WorkflowNode[];
}

export async function saveWorkflow(
  input: SaveWorkflowInput,
): Promise<WorkflowDefinition> {
  const response = await fetch(`${API_BASE_URL}/workflows/${input.id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: input.name,
      nodes: input.nodes,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to save workflow");
  }

  return response.json();
}
