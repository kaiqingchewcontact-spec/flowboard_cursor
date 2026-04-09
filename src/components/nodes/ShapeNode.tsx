import { memo, useState, useCallback } from 'react';
import { Handle, Position, type NodeProps } from '@xyflow/react';
import type { ShapeData } from '../../types';
import { useAppStore } from '../../store';

function ShapeSVG({ variant, fill, stroke, strokeWidth }: { variant: string; fill: string; stroke: string; strokeWidth: number }) {
  const common = { fill, stroke, strokeWidth };
  switch (variant) {
    case 'circle':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="46" {...common} />
        </svg>
      );
    case 'diamond':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,2 98,50 50,98 2,50" {...common} />
        </svg>
      );
    case 'triangle':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="50,5 95,95 5,95" {...common} />
        </svg>
      );
    case 'hexagon':
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <polygon points="25,5 75,5 98,50 75,95 25,95 2,50" {...common} />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <rect x="2" y="2" width="96" height="96" rx="8" {...common} />
        </svg>
      );
  }
}

export const ShapeNode = memo(({ id, data, selected }: NodeProps) => {
  const d = data as unknown as ShapeData;
  const updateNodeData = useAppStore((s) => s.updateNodeData);
  const [editing, setEditing] = useState(false);

  const onLabelChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      updateNodeData(id, { label: e.target.value });
    },
    [id, updateNodeData]
  );

  return (
    <div
      className={`
        relative transition-all duration-200
        ${selected ? 'drop-shadow-[0_0_12px_rgba(99,102,241,0.4)]' : 'drop-shadow-lg'}
      `}
      style={{ width: '100%', height: '100%', minWidth: 80, minHeight: 80 }}
    >
      <Handle type="target" position={Position.Top} />
      <Handle type="source" position={Position.Bottom} />
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />

      <ShapeSVG
        variant={d.variant}
        fill={d.fillColor}
        stroke={d.strokeColor}
        strokeWidth={d.strokeWidth}
      />

      <div className="absolute inset-0 flex items-center justify-center p-2">
        {editing ? (
          <input
            className="bg-transparent text-center text-white font-semibold text-sm outline-none w-full"
            value={d.label}
            onChange={onLabelChange}
            onBlur={() => setEditing(false)}
            autoFocus
          />
        ) : (
          <span
            className="text-white font-semibold text-sm text-center cursor-text select-none drop-shadow-sm"
            onDoubleClick={() => setEditing(true)}
          >
            {d.label}
          </span>
        )}
      </div>
    </div>
  );
});

ShapeNode.displayName = 'ShapeNode';
