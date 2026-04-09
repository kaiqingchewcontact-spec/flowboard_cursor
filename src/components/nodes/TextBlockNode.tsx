import { memo, useState, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { TextBlockData } from '../../types';
import { useAppStore } from '../../store';

export const TextBlockNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as TextBlockData;
  const updateNodeData = useAppStore((s) => s.updateNodeData);
  const [editing, setEditing] = useState(false);

  const onContentChange = useCallback(
    (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      updateNodeData(id, { content: e.target.value });
    },
    [id, updateNodeData]
  );

  return (
    <div
      className={`
        min-w-[120px] transition-all duration-200
        ${selected ? 'ring-2 ring-accent/30 rounded-lg' : ''}
      `}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />

      {editing ? (
        <textarea
          className="w-full bg-transparent border-none outline-none resize-none"
          value={d.content}
          onChange={onContentChange}
          onBlur={() => setEditing(false)}
          autoFocus
          style={{
            fontSize: d.fontSize || 16,
            fontWeight: d.fontWeight || 'normal',
            textAlign: d.textAlign || 'left',
            color: d.color || '#f0f0f5',
            minHeight: 30,
          }}
        />
      ) : (
        <div
          className="whitespace-pre-wrap cursor-text select-none"
          onDoubleClick={() => setEditing(true)}
          style={{
            fontSize: d.fontSize || 16,
            fontWeight: d.fontWeight || 'normal',
            textAlign: d.textAlign || 'left',
            color: d.color || '#f0f0f5',
            minHeight: 30,
          }}
        >
          {d.content || 'Double-click to edit...'}
        </div>
      )}
    </div>
  );
});

TextBlockNode.displayName = 'TextBlockNode';
