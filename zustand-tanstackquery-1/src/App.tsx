/* eslint-disable @typescript-eslint/no-empty-object-type */
import { useEffect } from "react";
import { NodeDetails } from "./components/NodeDetails";
import { NodeList } from "./components/NodeList";
import { Toolbar } from "./components/Toolbar";
import { WorkflowMeta } from "./components/WorkflowMeta";
import { useWorkflowQuery } from "./features/workflow/hooks/useWorkflowQuery";
import { useWorkflowEditorStore } from "./features/workflow/store/workflow-editor.store";
import { type WorkflowNode } from "./features/workflow/types/workflow.types";

export interface AppProps {}

function getBadgeClassName(nodeType: WorkflowNode["type"]) {
  return nodeType === "trigger"
    ? "badge badge--trigger"
    : "badge badge--action";
}

export default function App(props: AppProps) {
  void props;

  const workflowId = "wf-1";

  const workflowQuery = useWorkflowQuery(workflowId);

  const initializeFromServer = useWorkflowEditorStore(
    (state) => state.initializeFromServer,
  );
  const draftNodes = useWorkflowEditorStore((state) => state.draftNodes);
  const selectedNodeId = useWorkflowEditorStore(
    (state) => state.selectedNodeId,
  );

  useEffect(() => {
    if (workflowQuery.data) {
      initializeFromServer(workflowQuery.data);
    }
  }, [workflowQuery.data, initializeFromServer]);

  if (workflowQuery.isLoading) {
    return <div className="app-status">Loading workflow...</div>;
  }

  if (workflowQuery.isError) {
    return <div className="app-status">Failed to load workflow.</div>;
  }

  return (
    <div className="app">
      <div className="editor-shell">
        <Toolbar />

        <main className="layout">
          <NodeList />

          <section className="canvas-column">
            <WorkflowMeta version={workflowQuery.data.version} />

            <section className="panel canvas-panel">
              <div className="panel__header">
                <div className="panel__title-wrap">
                  <h2 className="panel__title">Canvas preview</h2>
                  <p className="panel__subtitle">
                    A lightweight visual shell before moving to React Flow
                  </p>
                </div>
              </div>

              <div className="canvas-stage">
                <div className="canvas-stage__content">
                  <div className="canvas-stage__toolbar">
                    <div className="canvas-stage__toolbar-left">
                      <span className="canvas-chip">Server synced</span>
                      <span className="canvas-chip">Local draft active</span>
                    </div>

                    <div className="canvas-stage__toolbar-right">
                      <span className="canvas-chip">
                        Nodes: {draftNodes.length}
                      </span>
                    </div>
                  </div>

                  <div className="canvas-preview">
                    <div className="canvas-preview__row">
                      {draftNodes.map((node, index) => {
                        const isSelected = node.id === selectedNodeId;

                        return (
                          <div
                            key={node.id}
                            className={`canvas-node ${
                              isSelected ? "canvas-node--selected" : ""
                            }`}
                          >
                            <span className={getBadgeClassName(node.type)}>
                              {node.type}
                            </span>

                            <h3 className="canvas-node__title">{node.name}</h3>

                            <p className="canvas-node__text">
                              Visual placeholder for workflow graph node.
                            </p>

                            {index < draftNodes.length - 1 ? (
                              <div className="canvas-arrow">→</div>
                            ) : null}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </section>

          <NodeDetails />
        </main>
      </div>
    </div>
  );
}
