import { memo, useState, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Pin, PinOff } from 'lucide-react';
import type { StickyNoteData } from '../../types';
import { useAppStore } from '../../store';

const colorMap: Record<string, string> = {
  yellow: 'bg-sticky-yellow text-amber-900',
  pink: 'bg-sticky-pink text-rose-900',
  blue: 'bg-sticky-blue text-blue-900',
  green: 'bg-sticky-green text-green-900',
  purple: 'bg-sticky-purple text-purple-900',
  orange: 'bg-sticky-orange text-orange-900',
  teal: 'bg-sticky-teal text-teal-900',
  red: 'bg-sticky-red text-red-900',
};

const shadowMap: Record<string, string> = {
  yellow: 'shadow-[0_4px_24px_rgba(254,240,138,0.3)]',
  pink: 'shadow-[0_4px_24px_rgba(253,164,175,0.3)]',
  blue: 'shadow-[0_4px_24px_rgba(147,197,253,0.3)]',
  green: 'shadow-[0_4px_24px_rgba(134,239,172,0.3)]',
  purple: 'shadow-[0_4px_24px_rgba(196,181,253,0.3)]',
  orange: 'shadow-[0_4px_24px_rgba(253,186,116,0.3)]',
  teal: 'shadow-[0_4px_24px_rgba(94,234,212,0.3)]',
  red: 'shadow-[0_4px_24px_rgba(252,165,165,0.3)]',
};

export const StickyNoteNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as StickyNoteData;
  const updateNodeData = useAppStore((s) => s.updateNodeData);
  const [editing, setEditing] = useState(false);

  const onContentChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      updateNodeData(id, { content: e.target.value });
    },
    [id, updateNodeData]
  );

  const togglePin = useCallback(() => {
    updateNodeData(id, { pinned: !d.pinned });
  }, [id, d.pinned, updateNodeData]);

  return (
    <div
      className={`
        relative rounded-lg min-w-[160px] min-h-[100px] p-3 transition-all duration-200
        ${colorMap[d.color] || colorMap.yellow}
        ${selected ? shadowMap[d.color] || shadowMap.yellow : 'shadow-lg'}
        ${selected ? 'ring-2 ring-accent/50' : ''}
      `}
      style={{ fontSize: d.fontSize || 14 }}
    >
      <Handle type="target" position={Position.Top} className="!opacity-0 hover:!opacity-100" />
      <Handle type="source" position={Position.Bottom} className="!opacity-0 hover:!opacity-100" />
      <Handle type="target" position={Position.Left} className="!opacity-0 hover:!opacity-100" />
      <Handle type="source" position={Position.Right} className="!opacity-0 hover:!opacity-100" />

      <button
        onClick={togglePin}
        className="absolute top-1.5 right-1.5 p-1 rounded opacity-40 hover:opacity-100 transition-opacity"
      >
        {d.pinned ? <Pin size={12} /> : <PinOff size={12} />}
      </button>

      {editing ? (
        <textarea
          className="w-full h-full bg-transparent border-none outline-none resize-none font-medium leading-relaxed"
          value={d.content}
          onChange={onContentChange}
          onBlur={() => setEditing(false)}
          autoFocus
          style={{ fontSize: d.fontSize || 14, minHeight: 60 }}
        />
      ) : (
        <div
          className="whitespace-pre-wrap font-medium leading-relaxed cursor-text select-none"
          onDoubleClick={() => setEditing(true)}
          style={{ fontSize: d.fontSize || 14, minHeight: 60 }}
        >
          {d.content || 'Double-click to edit...'}
        </div>
      )}

      <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-lg bg-black/5" />
    </div>
  );
});

StickyNoteNode.displayName = 'StickyNoteNode';
