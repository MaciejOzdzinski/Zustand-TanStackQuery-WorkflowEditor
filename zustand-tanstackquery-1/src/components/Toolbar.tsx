import { useSaveWorkflowMutation } from "../features/workflow/hooks/useSaveWorkflowMutation";
import { useWorkflowEditorStore } from "../features/workflow/store/workflow-editor.store";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ToolbarProps {}

export function Toolbar(props: ToolbarProps) {
  void props;

  const workflowId = useWorkflowEditorStore((state) => state.workflowId);
  const workflowName = useWorkflowEditorStore((state) => state.workflowName);
  const draftNodes = useWorkflowEditorStore((state) => state.draftNodes);
  const addNode = useWorkflowEditorStore((state) => state.addNode);

  const saveMutation = useSaveWorkflowMutation();

  const handleSave = () => {
    if (!workflowId) {
      return;
    }

    saveMutation.mutate({
      id: workflowId,
      name: workflowName,
      nodes: draftNodes,
    });
  };

  return (
    <header className="topbar">
      <div className="topbar__left">
        <span className="topbar__eyebrow">Agent Flow Builder</span>
        <h1 className="topbar__title">Workflow Editor</h1>
        <p className="topbar__subtitle">
          TanStack Query manages server state. Zustand drives the editor draft.
        </p>
      </div>

      <div className="topbar__right">
        <button className="button button--ghost" type="button">
          Preview
        </button>

        <button className="button" onClick={addNode}>
          Add node
        </button>

        <button
          className="button button--success"
          onClick={handleSave}
          disabled={saveMutation.isPending}
        >
          {saveMutation.isPending ? "Saving..." : "Save workflow"}
        </button>
      </div>
    </header>
  );
}
