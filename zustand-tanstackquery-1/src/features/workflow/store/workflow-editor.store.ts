import { create } from "zustand";
import type { WorkflowDefinition, WorkflowNode } from "../types/workflow.types";

export interface WorkflowEditorState {
  workflowId: string | null;
  workflowName: string;
  draftNodes: WorkflowNode[];
  selectedNodeId: string | null;
  isInitialized: boolean;
}

export interface WorkflowEditorActions {
  initializeFromServer: (workflow: WorkflowDefinition) => void;
  setWorkflowName: (name: string) => void;
  addNode: () => void;
  selectNode: (id: string) => void;
  renameSelectedNode: (name: string) => void;
  resetEditor: () => void;
}

export type WorkflowEditorStore = WorkflowEditorState & WorkflowEditorActions;

const initialState: WorkflowEditorState = {
  workflowId: null,
  workflowName: "",
  draftNodes: [],
  selectedNodeId: null,
  isInitialized: false,
};

export const useWorkflowEditorStore = create<WorkflowEditorStore>(
  (set, get) => ({
    ...initialState,

    initializeFromServer: (workflow: WorkflowDefinition) => {
      const state = get();

      if (state.isInitialized && state.workflowId === workflow.id) {
        return;
      }

      set({
        workflowId: workflow.id,
        workflowName: workflow.name,
        draftNodes: workflow.nodes,
        selectedNodeId: workflow.nodes[0]?.id ?? null,
        isInitialized: true,
      });
    },

    setWorkflowName: (name: string) => {
      set({ workflowName: name });
    },

    addNode: () =>
      set((state) => {
        const newId = crypto.randomUUID();

        return {
          draftNodes: [
            ...state.draftNodes,
            {
              id: newId,
              name: `New Action ${state.draftNodes.length + 1}`,
              type: "action",
            },
          ],
          selectedNodeId: newId,
        };
      }),

    selectNode: (id: string) => {
      set({ selectedNodeId: id });
    },

    renameSelectedNode: (name: string) =>
      set((state) => ({
        draftNodes: state.draftNodes.map((node) =>
          node.id === state.selectedNodeId ? { ...node, name } : node,
        ),
      })),

    resetEditor: () => {
      set(initialState);
    },
  }),
);
