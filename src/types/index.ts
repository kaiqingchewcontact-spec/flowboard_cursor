import type { Node, Edge } from '@xyflow/react';

export type NodeType = 'stickyNote' | 'taskCard' | 'shape' | 'textBlock' | 'imageCard';

export type ShapeVariant = 'rectangle' | 'circle' | 'diamond' | 'triangle' | 'hexagon';

export type StickyNoteColor = 
  | 'yellow' | 'pink' | 'blue' | 'green' | 'purple' | 'orange' | 'teal' | 'red';

export type Priority = 'low' | 'medium' | 'high' | 'urgent';

export interface StickyNoteData {
  type: 'stickyNote';
  content: string;
  color: StickyNoteColor;
  fontSize: number;
  pinned: boolean;
}

export interface TaskCardData {
  type: 'taskCard';
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  dueDate: string | null;
  checklist: { id: string; text: string; done: boolean }[];
  tags: string[];
}

export interface ShapeData {
  type: 'shape';
  variant: ShapeVariant;
  label: string;
  fillColor: string;
  strokeColor: string;
  strokeWidth: number;
}

export interface TextBlockData {
  type: 'textBlock';
  content: string;
  fontSize: number;
  fontWeight: 'normal' | 'bold';
  textAlign: 'left' | 'center' | 'right';
  color: string;
}

export interface ImageCardData {
  type: 'imageCard';
  src: string;
  alt: string;
  caption: string;
}

export type FlowNodeData = StickyNoteData | TaskCardData | ShapeData | TextBlockData | ImageCardData;

export type FlowNode = Node<Record<string, unknown>>;
export type FlowEdge = Edge;

export interface Board {
  id: string;
  name: string;
  description: string;
  nodes: FlowNode[];
  edges: FlowEdge[];
  createdAt: string;
  updatedAt: string;
  thumbnail?: string;
}

export interface Template {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'planning' | 'brainstorm' | 'design' | 'productivity' | 'analysis';
  nodes: FlowNode[];
  edges: FlowEdge[];
}

export type ToolMode = 
  | 'select' 
  | 'pan' 
  | 'stickyNote' 
  | 'taskCard' 
  | 'shape' 
  | 'text' 
  | 'connector'
  | 'draw';

export type ThemeMode = 'light' | 'dark' | 'auto';

export interface FlowSession {
  isActive: boolean;
  startTime: number | null;
  duration: number;
  pomodoroMinutes: number;
  breakMinutes: number;
  currentPhase: 'focus' | 'break';
  sessionsCompleted: number;
  ambientSound: string | null;
  volume: number;
}

export interface AppState {
  boards: Board[];
  activeBoardId: string | null;
  toolMode: ToolMode;
  selectedShapeVariant: ShapeVariant;
  selectedStickyColor: StickyNoteColor;
  theme: ThemeMode;
  sidebarOpen: boolean;
  sidebarTab: 'boards' | 'templates' | 'properties';
  flowSession: FlowSession;
  isPremium: boolean;
}
