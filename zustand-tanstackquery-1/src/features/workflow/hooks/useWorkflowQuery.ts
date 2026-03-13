import { useQuery } from "@tanstack/react-query";
import { getWorkflow } from "../api/workflow.api";

export function useWorkflowQuery(workflowId: string) {
  return useQuery({
    queryKey: ["workflow", workflowId],
    queryFn: () => getWorkflow(workflowId),
  });
}
