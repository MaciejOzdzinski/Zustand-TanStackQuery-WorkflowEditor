import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveWorkflow } from "../api/workflow.api";

export function useSaveWorkflowMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saveWorkflow,
    onSuccess: (updatedWorkflow) => {
      queryClient.invalidateQueries({
        queryKey: ["workflow", updatedWorkflow.id],
      });
    },
  });
}
