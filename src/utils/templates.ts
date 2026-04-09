import { v4 as uuid } from 'uuid';
import type { Template, FlowNode, FlowEdge, FlowNodeData } from '../types';

function makeNode(
  x: number,
  y: number,
  data: FlowNodeData,
  w = 200,
  h = 120,
): FlowNode {
  return {
    id: uuid(),
    type: data.type,
    position: { x, y },
    data: data as unknown as Record<string, unknown>,
    width: w,
    height: h,
  };
}

function makeEdge(source: string, target: string): FlowEdge {
  return {
    id: uuid(),
    source,
    target,
    type: 'smoothstep',
    animated: true,
  };
}

function dailyPlanner(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const title = makeNode(300, 20, {
    type: 'textBlock', content: '📅 Daily Planner', fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: '#6366f1',
  }, 280, 50);

  const morning = makeNode(50, 120, {
    type: 'stickyNote', content: '🌅 Morning Routine\n• Meditate 10 min\n• Exercise\n• Healthy breakfast', color: 'yellow', fontSize: 14, pinned: false,
  }, 220, 160);

  const tasks = makeNode(320, 120, {
    type: 'taskCard', title: 'Top 3 Priorities', description: 'Focus on what matters most today', completed: false, priority: 'high', dueDate: null,
    checklist: [
      { id: uuid(), text: 'Priority task #1', done: false },
      { id: uuid(), text: 'Priority task #2', done: false },
      { id: uuid(), text: 'Priority task #3', done: false },
    ],
    tags: ['daily'],
  }, 240, 200);

  const afternoon = makeNode(610, 120, {
    type: 'stickyNote', content: '☀️ Afternoon Focus\n• Deep work block\n• Review progress\n• Team check-in', color: 'blue', fontSize: 14, pinned: false,
  }, 220, 160);

  const evening = makeNode(320, 380, {
    type: 'stickyNote', content: '🌙 Evening Wind-down\n• Journal reflection\n• Plan tomorrow\n• Screen-free time', color: 'purple', fontSize: 14, pinned: false,
  }, 220, 160);

  const edges = [
    makeEdge(morning.id, tasks.id),
    makeEdge(tasks.id, afternoon.id),
    makeEdge(afternoon.id, evening.id),
  ];

  return { nodes: [title, morning, tasks, afternoon, evening], edges };
}

function mindMap(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const center = makeNode(350, 250, {
    type: 'shape', variant: 'circle', label: '💡 Main Idea', fillColor: '#6366f1', strokeColor: '#818cf8', strokeWidth: 2,
  }, 160, 160);

  const branches = [
    { x: 100, y: 50, label: 'Branch 1', color: '#10b981' },
    { x: 600, y: 50, label: 'Branch 2', color: '#f59e0b' },
    { x: 100, y: 450, label: 'Branch 3', color: '#ec4899' },
    { x: 600, y: 450, label: 'Branch 4', color: '#3b82f6' },
  ];

  const branchNodes = branches.map((b) =>
    makeNode(b.x, b.y, {
      type: 'shape', variant: 'rectangle', label: b.label, fillColor: b.color, strokeColor: b.color, strokeWidth: 2,
    }, 150, 80)
  );

  const edges = branchNodes.map((n) => makeEdge(center.id, n.id));

  return { nodes: [center, ...branchNodes], edges };
}

function swotAnalysis(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const title = makeNode(250, 10, {
    type: 'textBlock', content: '📊 SWOT Analysis', fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#6366f1',
  }, 260, 44);

  const s = makeNode(40, 80, {
    type: 'stickyNote', content: '💪 Strengths\n• \n• \n• ', color: 'green', fontSize: 14, pinned: false,
  }, 240, 180);
  const w = makeNode(320, 80, {
    type: 'stickyNote', content: '⚠️ Weaknesses\n• \n• \n• ', color: 'orange', fontSize: 14, pinned: false,
  }, 240, 180);
  const o = makeNode(40, 300, {
    type: 'stickyNote', content: '🚀 Opportunities\n• \n• \n• ', color: 'blue', fontSize: 14, pinned: false,
  }, 240, 180);
  const t = makeNode(320, 300, {
    type: 'stickyNote', content: '🔥 Threats\n• \n• \n• ', color: 'red', fontSize: 14, pinned: false,
  }, 240, 180);

  return { nodes: [title, s, w, o, t], edges: [] };
}

function kanbanBoard(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const cols = ['📋 To Do', '🔄 In Progress', '✅ Done'];
  const nodes: FlowNode[] = [];

  cols.forEach((col, i) => {
    const header = makeNode(i * 280 + 30, 20, {
      type: 'textBlock', content: col, fontSize: 20, fontWeight: 'bold', textAlign: 'center', color: '#f0f0f5',
    }, 240, 40);
    nodes.push(header);

    for (let j = 0; j < 3; j++) {
      const card = makeNode(i * 280 + 30, 80 + j * 140, {
        type: 'taskCard', title: `Task ${i * 3 + j + 1}`, description: 'Add description...', completed: i === 2, priority: j === 0 ? 'high' : j === 1 ? 'medium' : 'low', dueDate: null,
        checklist: [], tags: [col.replace(/[^\w\s]/g, '').trim()],
      }, 240, 120);
      nodes.push(card);
    }
  });

  return { nodes, edges: [] };
}

function brainstorm(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const title = makeNode(280, 20, {
    type: 'textBlock', content: '🧠 Idea Shower', fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#f59e0b',
  }, 240, 44);

  const stickyColors: Array<'yellow' | 'pink' | 'blue' | 'green' | 'purple' | 'orange'> = ['yellow', 'pink', 'blue', 'green', 'purple', 'orange'];
  const nodes: FlowNode[] = [title];

  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2 - Math.PI / 2;
    const x = 310 + Math.cos(angle) * 250;
    const y = 280 + Math.sin(angle) * 200;
    nodes.push(
      makeNode(x, y, {
        type: 'stickyNote', content: `Idea ${i + 1}\n\nType your idea here...`, color: stickyColors[i], fontSize: 14, pinned: false,
      }, 180, 140)
    );
  }

  return { nodes, edges: [] };
}

function productRoadmap(): { nodes: FlowNode[]; edges: FlowEdge[] } {
  const title = makeNode(300, 10, {
    type: 'textBlock', content: '🗺️ Product Roadmap', fontSize: 26, fontWeight: 'bold', textAlign: 'center', color: '#6366f1',
  }, 280, 44);

  const phases = ['Q1: Foundation', 'Q2: Growth', 'Q3: Scale', 'Q4: Optimize'];
  const phaseColors = ['#3b82f6', '#10b981', '#f59e0b', '#ec4899'];
  const nodes: FlowNode[] = [title];
  const phaseNodes: FlowNode[] = [];

  phases.forEach((phase, i) => {
    const node = makeNode(i * 240 + 20, 90, {
      type: 'shape', variant: 'rectangle', label: phase, fillColor: phaseColors[i], strokeColor: phaseColors[i], strokeWidth: 2,
    }, 200, 60);
    phaseNodes.push(node);
    nodes.push(node);

    nodes.push(
      makeNode(i * 240 + 20, 180, {
        type: 'stickyNote', content: `Key deliverables for ${phase}:\n• Feature A\n• Feature B\n• Milestone`, color: i % 2 === 0 ? 'blue' : 'green', fontSize: 13, pinned: false,
      }, 200, 160)
    );
  });

  const edges: FlowEdge[] = [];
  for (let i = 0; i < phaseNodes.length - 1; i++) {
    edges.push(makeEdge(phaseNodes[i].id, phaseNodes[i + 1].id));
  }

  return { nodes, edges };
}

export const templates: Template[] = [
  { id: 'daily-planner', name: 'Daily Planner', description: 'Organize your day with morning, afternoon & evening blocks', icon: '📅', category: 'productivity', ...dailyPlanner() },
  { id: 'mind-map', name: 'Mind Map', description: 'Branch out ideas from a central concept', icon: '🧠', category: 'brainstorm', ...mindMap() },
  { id: 'swot', name: 'SWOT Analysis', description: 'Strengths, Weaknesses, Opportunities, Threats', icon: '📊', category: 'analysis', ...swotAnalysis() },
  { id: 'kanban', name: 'Kanban Board', description: 'Track tasks across To Do, In Progress, Done', icon: '📋', category: 'planning', ...kanbanBoard() },
  { id: 'brainstorm', name: 'Idea Shower', description: 'Free-form brainstorming with colorful sticky notes', icon: '💡', category: 'brainstorm', ...brainstorm() },
  { id: 'roadmap', name: 'Product Roadmap', description: 'Plan quarterly milestones and deliverables', icon: '🗺️', category: 'planning', ...productRoadmap() },
];
