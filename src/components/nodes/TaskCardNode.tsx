import { memo, useState, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { CheckCircle2, Circle, Calendar, Flag, Plus, ChevronDown, ChevronUp } from 'lucide-react';
import { v4 as uuid } from 'uuid';
import type { TaskCardData, Priority } from '../../types';
import { useAppStore } from '../../store';

const priorityConfig: Record<Priority, { color: string; label: string }> = {
  low: { color: 'text-priority-low', label: 'Low' },
  medium: { color: 'text-priority-medium', label: 'Med' },
  high: { color: 'text-priority-high', label: 'High' },
  urgent: { color: 'text-priority-urgent', label: 'Urgent' },
};

export const TaskCardNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as TaskCardData;
  const updateNodeData = useAppStore((s) => s.updateNodeData);
  const [expanded, setExpanded] = useState(false);
  const [editingTitle, setEditingTitle] = useState(false);
  const theme = useAppStore((s) => s.theme);

  const toggleComplete = useCallback(() => {
    updateNodeData(id, { completed: !d.completed });
  }, [id, d.completed, updateNodeData]);

  const toggleChecklistItem = useCallback(
    (itemId: string) => {
      const checklist = d.checklist.map((item) =>
        item.id === itemId ? { ...item, done: !item.done } : item
      );
      updateNodeData(id, { checklist });
    },
    [id, d.checklist, updateNodeData]
  );

  const addChecklistItem = useCallback(() => {
    const checklist = [...d.checklist, { id: uuid(), text: 'New item', done: false }];
    updateNodeData(id, { checklist });
  }, [id, d.checklist, updateNodeData]);

  const cyclePriority = useCallback(() => {
    const order: Priority[] = ['low', 'medium', 'high', 'urgent'];
    const idx = order.indexOf(d.priority);
    updateNodeData(id, { priority: order[(idx + 1) % order.length] });
  }, [id, d.priority, updateNodeData]);

  const isDark = theme === 'dark';
  const doneCount = d.checklist.filter((i) => i.done).length;

  return (
    <div
      className={`
        rounded-xl min-w-[220px] overflow-hidden transition-all duration-200
        ${isDark ? 'bg-surface border border-border' : 'bg-surface-light border border-border-light'}
        ${selected ? 'ring-2 ring-accent shadow-[0_4px_24px_rgba(99,102,241,0.25)]' : 'shadow-lg'}
        ${d.completed ? 'opacity-70' : ''}
      `}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />

      <div className="p-3 space-y-2">
        <div className="flex items-start gap-2">
          <button onClick={toggleComplete} className="mt-0.5 flex-shrink-0">
            {d.completed ? (
              <CheckCircle2 size={18} className="text-flow-green" />
            ) : (
              <Circle size={18} className={isDark ? 'text-text-secondary' : 'text-text-secondary-light'} />
            )}
          </button>

          <div className="flex-1">
            {editingTitle ? (
              <input
                className={`w-full bg-transparent border-none outline-none font-semibold text-sm ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}
                value={d.title}
                onChange={(e) => updateNodeData(id, { title: e.target.value })}
                onBlur={() => setEditingTitle(false)}
                autoFocus
              />
            ) : (
              <div
                className={`font-semibold text-sm cursor-text ${d.completed ? 'line-through' : ''} ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}
                onDoubleClick={() => setEditingTitle(true)}
              >
                {d.title || 'Untitled Task'}
              </div>
            )}
          </div>
        </div>

        {d.description && (
          <p className={`text-xs pl-7 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>{d.description}</p>
        )}

        <div className="flex items-center gap-2 pl-7">
          <button onClick={cyclePriority} className={`flex items-center gap-1 text-xs ${priorityConfig[d.priority].color}`}>
            <Flag size={11} />
            {priorityConfig[d.priority].label}
          </button>
          {d.dueDate && (
            <span className={`flex items-center gap-1 text-xs ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
              <Calendar size={11} /> {d.dueDate}
            </span>
          )}
          {d.tags.map((tag) => (
            <span key={tag} className="text-[10px] px-1.5 py-0.5 rounded-full bg-accent/20 text-accent font-medium">
              {tag}
            </span>
          ))}
        </div>

        {d.checklist.length > 0 && (
          <div className="pl-7">
            <button
              onClick={() => setExpanded(!expanded)}
              className={`flex items-center gap-1 text-xs ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'} hover:text-accent`}
            >
              {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              {doneCount}/{d.checklist.length} items
            </button>
            {expanded && (
              <div className="mt-1 space-y-1">
                {d.checklist.map((item) => (
                  <label key={item.id} className="flex items-center gap-1.5 text-xs cursor-pointer group">
                    <button onClick={() => toggleChecklistItem(item.id)}>
                      {item.done ? (
                        <CheckCircle2 size={13} className="text-flow-green" />
                      ) : (
                        <Circle size={13} className={isDark ? 'text-text-secondary' : 'text-text-secondary-light'} />
                      )}
                    </button>
                    <span className={item.done ? 'line-through opacity-50' : ''}>
                      {item.text}
                    </span>
                  </label>
                ))}
                <button
                  onClick={addChecklistItem}
                  className={`flex items-center gap-1 text-xs mt-1 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'} hover:text-accent`}
                >
                  <Plus size={12} /> Add item
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div
        className="h-1"
        style={{ background: `var(--color-priority-${d.priority})` }}
      />
    </div>
  );
});

TaskCardNode.displayName = 'TaskCardNode';
