import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuid } from 'uuid';
import {
  type AppState,
  type Board,
  type FlowNode,
  type FlowEdge,
  type ToolMode,
  type ShapeVariant,
  type StickyNoteColor,
  type ThemeMode,
  type FlowSession,
  type FlowNodeData,
} from '../types';

function createDefaultBoard(): Board {
  return {
    id: uuid(),
    name: 'My First Board',
    description: 'Start creating your flow',
    nodes: [],
    edges: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
}

const defaultFlowSession: FlowSession = {
  isActive: false,
  startTime: null,
  duration: 0,
  pomodoroMinutes: 25,
  breakMinutes: 5,
  currentPhase: 'focus',
  sessionsCompleted: 0,
  ambientSound: null,
  volume: 50,
};

interface Actions {
  // Board actions
  createBoard: (name?: string, description?: string) => string;
  deleteBoard: (id: string) => void;
  setActiveBoard: (id: string) => void;
  renameBoard: (id: string, name: string) => void;
  loadTemplate: (nodes: FlowNode[], edges: FlowEdge[], name: string) => string;

  // Node/Edge actions
  setNodes: (nodes: FlowNode[]) => void;
  setEdges: (edges: FlowEdge[]) => void;
  addNode: (node: FlowNode) => void;
  updateNodeData: (nodeId: string, data: Partial<FlowNodeData>) => void;
  removeNodes: (nodeIds: string[]) => void;
  removeEdges: (edgeIds: string[]) => void;

  // Tool actions
  setToolMode: (mode: ToolMode) => void;
  setSelectedShapeVariant: (v: ShapeVariant) => void;
  setSelectedStickyColor: (c: StickyNoteColor) => void;

  // UI actions
  setTheme: (theme: ThemeMode) => void;
  toggleSidebar: () => void;
  setSidebarTab: (tab: 'boards' | 'templates' | 'properties') => void;

  // Flow session actions
  startFlowSession: () => void;
  stopFlowSession: () => void;
  updateFlowSession: (updates: Partial<FlowSession>) => void;
  togglePremium: () => void;
}

export const useAppStore = create<AppState & Actions>()(
  persist(
    (set, get) => {
      const defaultBoard = createDefaultBoard();
      return {
        boards: [defaultBoard],
        activeBoardId: defaultBoard.id,
        toolMode: 'select',
        selectedShapeVariant: 'rectangle',
        selectedStickyColor: 'yellow',
        theme: 'dark',
        sidebarOpen: true,
        sidebarTab: 'boards',
        flowSession: defaultFlowSession,
        isPremium: true,

        createBoard: (name, description) => {
          const board: Board = {
            id: uuid(),
            name: name || 'Untitled Board',
            description: description || '',
            nodes: [],
            edges: [],
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set((s) => ({ boards: [...s.boards, board], activeBoardId: board.id }));
          return board.id;
        },

        deleteBoard: (id) => {
          set((s) => {
            const boards = s.boards.filter((b) => b.id !== id);
            const activeBoardId =
              s.activeBoardId === id ? (boards[0]?.id || null) : s.activeBoardId;
            return { boards, activeBoardId };
          });
        },

        setActiveBoard: (id) => set({ activeBoardId: id }),

        renameBoard: (id, name) => {
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === id ? { ...b, name, updatedAt: new Date().toISOString() } : b
            ),
          }));
        },

        loadTemplate: (nodes, edges, name) => {
          const board: Board = {
            id: uuid(),
            name,
            description: 'Created from template',
            nodes,
            edges,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };
          set((s) => ({ boards: [...s.boards, board], activeBoardId: board.id }));
          return board.id;
        },

        setNodes: (nodes) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? { ...b, nodes, updatedAt: new Date().toISOString() }
                : b
            ),
          }));
        },

        setEdges: (edges) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? { ...b, edges, updatedAt: new Date().toISOString() }
                : b
            ),
          }));
        },

        addNode: (node) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? { ...b, nodes: [...b.nodes, node], updatedAt: new Date().toISOString() }
                : b
            ),
          }));
        },

        updateNodeData: (nodeId, data) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? {
                    ...b,
                    nodes: b.nodes.map((n) =>
                      n.id === nodeId ? { ...n, data: { ...n.data, ...data } } : n
                    ),
                    updatedAt: new Date().toISOString(),
                  }
                : b
            ),
          }));
        },

        removeNodes: (nodeIds) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? {
                    ...b,
                    nodes: b.nodes.filter((n) => !nodeIds.includes(n.id)),
                    updatedAt: new Date().toISOString(),
                  }
                : b
            ),
          }));
        },

        removeEdges: (edgeIds) => {
          const { activeBoardId } = get();
          if (!activeBoardId) return;
          set((s) => ({
            boards: s.boards.map((b) =>
              b.id === activeBoardId
                ? {
                    ...b,
                    edges: b.edges.filter((e) => !edgeIds.includes(e.id)),
                    updatedAt: new Date().toISOString(),
                  }
                : b
            ),
          }));
        },

        setToolMode: (mode) => set({ toolMode: mode }),
        setSelectedShapeVariant: (v) => set({ selectedShapeVariant: v }),
        setSelectedStickyColor: (c) => set({ selectedStickyColor: c }),

        setTheme: (theme) => set({ theme }),
        toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
        setSidebarTab: (tab) => set({ sidebarTab: tab, sidebarOpen: true }),

        startFlowSession: () =>
          set((s) => ({
            flowSession: {
              ...s.flowSession,
              isActive: true,
              startTime: Date.now(),
              currentPhase: 'focus',
            },
          })),

        stopFlowSession: () =>
          set((s) => ({
            flowSession: {
              ...s.flowSession,
              isActive: false,
              startTime: null,
              sessionsCompleted: s.flowSession.sessionsCompleted + 1,
            },
          })),

        updateFlowSession: (updates) =>
          set((s) => ({
            flowSession: { ...s.flowSession, ...updates },
          })),

        togglePremium: () => set((s) => ({ isPremium: !s.isPremium })),
      };
    },
    {
      name: 'flowboard-storage',
      version: 1,
    }
  )
);
