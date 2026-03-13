/* eslint-disable @typescript-eslint/no-empty-object-type */
import { useWorkflowEditorStore } from "../features/workflow/store/workflow-editor.store";
import type { WorkflowNode } from "../features/workflow/types/workflow.types";

export interface NodeListProps {}

function getBadgeClassName(nodeType: WorkflowNode["type"]) {
  return nodeType === "trigger"
    ? "badge badge--trigger"
    : "badge badge--action";
}

export function NodeList(props: NodeListProps) {
  void props;

  const draftNodes = useWorkflowEditorStore((state) => state.draftNodes);
  const selectedNodeId = useWorkflowEditorStore(
    (state) => state.selectedNodeId,
  );
  const selectNode = useWorkflowEditorStore((state) => state.selectNode);

  return (
    <aside className="sidebar">
      <section className="panel sidebar__section">
        <div className="panel__header">
          <div className="panel__title-wrap">
            <h2 className="panel__title">Graph outline</h2>
            <p className="panel__subtitle">Nodes available in this workflow</p>
          </div>
        </div>

        <div className="sidebar-stats">
          <div className="stat-card">
            <div className="stat-card__label">Total nodes</div>
            <div className="stat-card__value">{draftNodes.length}</div>
          </div>
        </div>
      </section>

      <section className="panel sidebar__section">
        <div className="panel__header">
          <div className="panel__title-wrap">
            <h2 className="panel__title">Nodes</h2>
            <p className="panel__subtitle">
              Select a node to edit its configuration
            </p>
          </div>
        </div>

        <div className="node-list">
          {draftNodes.map((node, index) => {
            const isSelected = node.id === selectedNodeId;

            return (
              <button
                key={node.id}
                type="button"
                className={`node-item ${isSelected ? "node-item--selected" : ""}`}
                onClick={() => selectNode(node.id)}
              >
                <div className="node-item__top">
                  <div>
                    <div className="node-item__name">{node.name}</div>
                    <div className="node-item__meta">Step {index + 1}</div>
                  </div>

                  <span className={getBadgeClassName(node.type)}>
                    {node.type}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
