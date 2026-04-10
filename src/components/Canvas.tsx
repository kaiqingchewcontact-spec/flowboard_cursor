import { useCallback, useRef } from 'react';
import {
  ReactFlow,
  Background,
  BackgroundVariant,
  MiniMap,
  useReactFlow,
  type OnNodesChange,
  type OnEdgesChange,
  type OnConnect,
  type Connection,
  type NodeTypes,
  applyNodeChanges,
  applyEdgeChanges,
  addEdge,
  ConnectionMode,
  SelectionMode,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import { v4 as uuid } from 'uuid';
import { toPng } from 'html-to-image';

import { useAppStore } from '../store';
import type { FlowNode, FlowEdge, FlowNodeData, ShapeData } from '../types';

import { StickyNoteNode } from './nodes/StickyNoteNode';
import { TaskCardNode } from './nodes/TaskCardNode';
import { ShapeNode } from './nodes/ShapeNode';
import { TextBlockNode } from './nodes/TextBlockNode';

import { Toolbar } from './toolbar/Toolbar';
import { Sidebar } from './sidebar/Sidebar';
import { Header } from './common/Header';
import { FlowMode } from './flow-mode/FlowMode';

const nodeTypes: NodeTypes = {
  stickyNote: StickyNoteNode,
  taskCard: TaskCardNode,
  shape: ShapeNode,
  textBlock: TextBlockNode,
};

const defaultEdgeOptions = {
  type: 'smoothstep',
  animated: true,
  markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 },
  style: { strokeWidth: 2 },
};

function getNewNodeData(store: ReturnType<typeof useAppStore.getState>): { type: string; data: FlowNodeData; width: number; height: number } | null {
  switch (store.toolMode) {
    case 'stickyNote':
      return {
        type: 'stickyNote',
        data: { type: 'stickyNote', content: '', color: store.selectedStickyColor, fontSize: 14, pinned: false },
        width: 200, height: 140,
      };
    case 'taskCard':
      return {
        type: 'taskCard',
        data: { type: 'taskCard', title: 'New Task', description: '', completed: false, priority: 'medium', dueDate: null, checklist: [], tags: [] },
        width: 240, height: 140,
      };
    case 'shape':
      return {
        type: 'shape',
        data: { type: 'shape', variant: store.selectedShapeVariant, label: 'Label', fillColor: '#6366f1', strokeColor: '#818cf8', strokeWidth: 2 },
        width: 120, height: 120,
      };
    case 'text':
      return {
        type: 'textBlock',
        data: { type: 'textBlock', content: 'Type here...', fontSize: 16, fontWeight: 'normal', textAlign: 'left', color: '#f0f0f5' },
        width: 200, height: 40,
      };
    default:
      return null;
  }
}

export function Canvas() {
  const {
    boards, activeBoardId, toolMode, theme, sidebarOpen,
    setNodes, setEdges, addNode,
  } = useAppStore();

  const reactFlowWrapper = useRef<HTMLDivElement>(null);
  const { screenToFlowPosition, zoomIn, zoomOut, fitView } = useReactFlow();

  const activeBoard = boards.find((b) => b.id === activeBoardId);
  const nodes = activeBoard?.nodes || [];
  const edges = activeBoard?.edges || [];
  const isDark = theme === 'dark';

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => {
      const updated = applyNodeChanges(changes, nodes);
      setNodes(updated as FlowNode[]);
    },
    [nodes, setNodes]
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => {
      const updated = applyEdgeChanges(changes, edges) as FlowEdge[];
      setEdges(updated);
    },
    [edges, setEdges]
  );

  const onConnect: OnConnect = useCallback(
    (connection: Connection) => {
      const updated = addEdge(
        { ...connection, id: uuid(), type: 'smoothstep', animated: true, markerEnd: { type: MarkerType.ArrowClosed, width: 16, height: 16 } },
        edges
      ) as FlowEdge[];
      setEdges(updated);
    },
    [edges, setEdges]
  );

  const onPaneClick = useCallback(
    (event: React.MouseEvent) => {
      const store = useAppStore.getState();
      const newNodeInfo = getNewNodeData(store);
      if (!newNodeInfo) return;

      const position = screenToFlowPosition({ x: event.clientX, y: event.clientY });
      const node: FlowNode = {
        id: uuid(),
        type: newNodeInfo.type,
        position: {
          x: position.x - newNodeInfo.width / 2,
          y: position.y - newNodeInfo.height / 2,
        },
        data: newNodeInfo.data as unknown as Record<string, unknown>,
        width: newNodeInfo.width,
        height: newNodeInfo.height,
      };
      addNode(node);
    },
    [screenToFlowPosition, addNode]
  );

  const handleExportPNG = useCallback(async () => {
    const el = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!el) return;
    try {
      const dataUrl = await toPng(el, {
        backgroundColor: isDark ? '#0a0a0f' : '#f5f5f7',
        quality: 1,
      });
      const link = document.createElement('a');
      link.download = `flowboard-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Export failed:', err);
    }
  }, [isDark]);

  const handleExportJSON = useCallback(() => {
    if (!activeBoard) return;
    const json = JSON.stringify({ nodes: activeBoard.nodes, edges: activeBoard.edges }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = `${activeBoard.name.replace(/\s+/g, '-').toLowerCase()}-${Date.now()}.json`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  }, [activeBoard]);

  const handleImportJSON = useCallback(
    (jsonStr: string) => {
      try {
        const data = JSON.parse(jsonStr);
        if (data.nodes) setNodes(data.nodes);
        if (data.edges) setEdges(data.edges);
      } catch (err) {
        console.error('Import failed:', err);
      }
    },
    [setNodes, setEdges]
  );

  const panOnDrag = toolMode === 'pan' ? [0, 1, 2] : [1, 2];
  const isCreationTool = ['stickyNote', 'taskCard', 'shape', 'text'].includes(toolMode);

  return (
    <div className="w-full h-full" ref={reactFlowWrapper}>
      <Sidebar />
      <Header
        onExportPNG={handleExportPNG}
        onExportJSON={handleExportJSON}
        onImportJSON={handleImportJSON}
        onZoomIn={() => zoomIn()}
        onZoomOut={() => zoomOut()}
        onFitView={() => fitView({ padding: 0.2, duration: 400 })}
      />
      <FlowMode />

      <div
        className={`
          w-full h-full transition-all duration-300
          ${sidebarOpen ? 'pl-72' : 'pl-0'}
        `}
        style={{ cursor: isCreationTool ? 'crosshair' : toolMode === 'pan' ? 'grab' : 'default' }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          defaultEdgeOptions={defaultEdgeOptions}
          connectionMode={ConnectionMode.Loose}
          selectionMode={SelectionMode.Partial}
          panOnDrag={panOnDrag}
          selectionOnDrag={toolMode === 'select'}
          zoomOnScroll
          zoomOnPinch
          fitView
          fitViewOptions={{ padding: 0.3 }}
          minZoom={0.05}
          maxZoom={4}
          snapToGrid
          snapGrid={[16, 16]}
          deleteKeyCode={['Backspace', 'Delete']}
          proOptions={{ hideAttribution: true }}
          className={isDark ? '!bg-canvas-bg' : '!bg-canvas-bg-light'}
        >
          <Background
            variant={BackgroundVariant.Dots}
            gap={24}
            size={1}
            color={isDark ? '#1c1c2e' : '#d0d0d8'}
          />
          <MiniMap
            position="bottom-right"
            style={{ marginBottom: 80, marginRight: 16 }}
            maskColor={isDark ? 'rgba(10,10,15,0.8)' : 'rgba(245,245,247,0.8)'}
            nodeColor={(node) => {
              const d = node.data as unknown as FlowNodeData;
              if (d.type === 'stickyNote') return '#fef08a';
              if (d.type === 'taskCard') return '#6366f1';
              if (d.type === 'shape') return (d as ShapeData).fillColor || '#6366f1';
              return '#888';
            }}
          />
        </ReactFlow>
      </div>

      <Toolbar />
    </div>
  );
}
