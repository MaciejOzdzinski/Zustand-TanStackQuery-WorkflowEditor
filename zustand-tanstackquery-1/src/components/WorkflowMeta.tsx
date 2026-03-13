import { useWorkflowEditorStore } from "../features/workflow/store/workflow-editor.store";

export interface WorkflowMetaProps {
  version: number;
}

export function WorkflowMeta(props: WorkflowMetaProps) {
  const { version } = props;

  const workflowName = useWorkflowEditorStore((state) => state.workflowName);
  const setWorkflowName = useWorkflowEditorStore(
    (state) => state.setWorkflowName,
  );
  const draftNodes = useWorkflowEditorStore((state) => state.draftNodes);

  return (
    <section className="panel panel--padded">
      <div className="panel__header">
        <div className="panel__title-wrap">
          <h2 className="panel__title">Workflow metadata</h2>
          <p className="panel__subtitle">
            Server-backed definition with local draft editing
          </p>
        </div>

        <span className="badge badge--warning">Draft</span>
      </div>

      <div className="field">
        <label className="field__label" htmlFor="workflow-name">
          Workflow name
        </label>
        <input
          id="workflow-name"
          className="field__input"
          value={workflowName}
          onChange={(event) => setWorkflowName(event.target.value)}
        />
      </div>

      <div className="info-list">
        <div className="info-row">
          <span className="info-row__label">Server version</span>
          <span className="info-row__value">v{version}</span>
        </div>

        <div className="info-row">
          <span className="info-row__label">Draft nodes</span>
          <span className="info-row__value">{draftNodes.length}</span>
        </div>

        <div className="info-row">
          <span className="info-row__label">Execution mode</span>
          <span className="info-row__value">Sequential</span>
        </div>
      </div>
    </section>
  );
}
