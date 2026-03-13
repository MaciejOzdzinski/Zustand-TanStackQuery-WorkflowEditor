import { useWorkflowEditorStore } from "../features/workflow/store/workflow-editor.store";
import type { WorkflowNode } from "../features/workflow/types/workflow.types";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface NodeDetailsProps {}

function getBadgeClassName(nodeType: WorkflowNode["type"]) {
  return nodeType === "trigger"
    ? "badge badge--trigger"
    : "badge badge--action";
}

export function NodeDetails(props: NodeDetailsProps) {
  void props;

  const draftNodes = useWorkflowEditorStore((state) => state.draftNodes);
  const selectedNodeId = useWorkflowEditorStore(
    (state) => state.selectedNodeId,
  );
  const renameSelectedNode = useWorkflowEditorStore(
    (state) => state.renameSelectedNode,
  );

  const selectedNode =
    draftNodes.find((node) => node.id === selectedNodeId) ?? null;

  if (!selectedNode) {
    return (
      <aside className="inspector">
        <section className="panel panel--padded">
          <div className="panel__title-wrap">
            <h2 className="panel__title">Inspector</h2>
            <p className="panel__subtitle">
              Select a node to inspect its details
            </p>
          </div>
        </section>
      </aside>
    );
  }

  return (
    <aside className="inspector">
      <section className="panel panel--padded">
        <div className="panel__header">
          <div className="panel__title-wrap">
            <h2 className="panel__title">Inspector</h2>
            <p className="panel__subtitle">
              Configuration for the selected node
            </p>
          </div>

          <span className={getBadgeClassName(selectedNode.type)}>
            {selectedNode.type}
          </span>
        </div>

        <div className="field">
          <label className="field__label" htmlFor="node-name">
            Node name
          </label>
          <input
            id="node-name"
            className="field__input"
            value={selectedNode.name}
            onChange={(event) => renameSelectedNode(event.target.value)}
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="node-type">
            Node type
          </label>
          <input
            id="node-type"
            className="field__input"
            value={selectedNode.type}
            disabled
          />
        </div>

        <div className="field">
          <label className="field__label" htmlFor="node-id">
            Node id
          </label>
          <input
            id="node-id"
            className="field__input"
            value={selectedNode.id}
            disabled
          />
        </div>
      </section>

      <section className="panel panel--padded">
        <div className="panel__title-wrap" style={{ marginBottom: 16 }}>
          <h2 className="panel__title">Node runtime</h2>
          <p className="panel__subtitle">Read-only preview for this example</p>
        </div>

        <div className="info-list">
          <div className="info-row">
            <span className="info-row__label">Status</span>
            <span className="info-row__value">Ready</span>
          </div>

          <div className="info-row">
            <span className="info-row__label">Retries</span>
            <span className="info-row__value">0</span>
          </div>

          <div className="info-row">
            <span className="info-row__label">Timeout</span>
            <span className="info-row__value">30s</span>
          </div>
        </div>
      </section>
    </aside>
  );
}
