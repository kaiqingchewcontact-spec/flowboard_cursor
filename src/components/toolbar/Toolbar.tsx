import { memo, useCallback } from 'react';
import {
  MousePointer2,
  Hand,
  StickyNote,
  ListTodo,
  Square,
  Type,
  Spline,
  Circle,
  Diamond,
  Triangle,
  Hexagon,
  Minus,
} from 'lucide-react';
import type { ToolMode, ShapeVariant, StickyNoteColor } from '../../types';
import { useAppStore } from '../../store';

const tools: { mode: ToolMode; icon: typeof MousePointer2; label: string; shortcut: string }[] = [
  { mode: 'select', icon: MousePointer2, label: 'Select', shortcut: 'V' },
  { mode: 'pan', icon: Hand, label: 'Pan', shortcut: 'H' },
  { mode: 'stickyNote', icon: StickyNote, label: 'Sticky Note', shortcut: 'S' },
  { mode: 'taskCard', icon: ListTodo, label: 'Task Card', shortcut: 'T' },
  { mode: 'shape', icon: Square, label: 'Shape', shortcut: 'R' },
  { mode: 'text', icon: Type, label: 'Text', shortcut: 'X' },
  { mode: 'connector', icon: Spline, label: 'Connector', shortcut: 'C' },
];

const shapes: { variant: ShapeVariant; icon: typeof Square }[] = [
  { variant: 'rectangle', icon: Square },
  { variant: 'circle', icon: Circle },
  { variant: 'diamond', icon: Diamond },
  { variant: 'triangle', icon: Triangle },
  { variant: 'hexagon', icon: Hexagon },
];

const stickyColors: StickyNoteColor[] = ['yellow', 'pink', 'blue', 'green', 'purple', 'orange', 'teal', 'red'];

const colorHexMap: Record<StickyNoteColor, string> = {
  yellow: '#fef08a',
  pink: '#fda4af',
  blue: '#93c5fd',
  green: '#86efac',
  purple: '#c4b5fd',
  orange: '#fdba74',
  teal: '#5eead4',
  red: '#fca5a5',
};

export const Toolbar = memo(() => {
  const toolMode = useAppStore((s) => s.toolMode);
  const setToolMode = useAppStore((s) => s.setToolMode);
  const selectedShapeVariant = useAppStore((s) => s.selectedShapeVariant);
  const setSelectedShapeVariant = useAppStore((s) => s.setSelectedShapeVariant);
  const selectedStickyColor = useAppStore((s) => s.selectedStickyColor);
  const setSelectedStickyColor = useAppStore((s) => s.setSelectedStickyColor);
  const theme = useAppStore((s) => s.theme);

  const isDark = theme === 'dark';

  const onToolClick = useCallback(
    (mode: ToolMode) => {
      setToolMode(mode);
    },
    [setToolMode]
  );

  return (
    <div className="fixed left-1/2 -translate-x-1/2 bottom-5 z-50 animate-slide-up">
      <div
        className={`
          flex items-center gap-1 px-2 py-1.5 rounded-2xl backdrop-blur-xl
          ${isDark ? 'bg-surface/90 border border-border shadow-[0_8px_40px_rgba(0,0,0,0.5)]' : 'bg-surface-light/90 border border-border-light shadow-[0_8px_40px_rgba(0,0,0,0.15)]'}
        `}
      >
        {tools.map(({ mode, icon: Icon, label, shortcut }) => (
          <button
            key={mode}
            onClick={() => onToolClick(mode)}
            title={`${label} (${shortcut})`}
            className={`
              relative flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-150
              ${toolMode === mode
                ? 'bg-accent text-white shadow-[0_2px_12px_rgba(99,102,241,0.4)]'
                : isDark
                  ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover'
                  : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'
              }
            `}
          >
            <Icon size={18} />
          </button>
        ))}

        {toolMode === 'shape' && (
          <>
            <div className={`w-px h-6 mx-1 ${isDark ? 'bg-border' : 'bg-border-light'}`} />
            {shapes.map(({ variant, icon: Icon }) => (
              <button
                key={variant}
                onClick={() => setSelectedShapeVariant(variant)}
                className={`
                  flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-150
                  ${selectedShapeVariant === variant
                    ? 'bg-accent/20 text-accent'
                    : isDark
                      ? 'text-text-secondary hover:text-text-primary'
                      : 'text-text-secondary-light hover:text-text-primary-light'
                  }
                `}
              >
                <Icon size={15} />
              </button>
            ))}
          </>
        )}

        {toolMode === 'stickyNote' && (
          <>
            <div className={`w-px h-6 mx-1 ${isDark ? 'bg-border' : 'bg-border-light'}`} />
            {stickyColors.map((color) => (
              <button
                key={color}
                onClick={() => setSelectedStickyColor(color)}
                className={`
                  w-6 h-6 rounded-full border-2 transition-all duration-150
                  ${selectedStickyColor === color
                    ? 'border-white scale-110 shadow-md'
                    : 'border-transparent hover:border-white/30 hover:scale-105'
                  }
                `}
                style={{ backgroundColor: colorHexMap[color] }}
              />
            ))}
          </>
        )}

        <div className={`w-px h-6 mx-1 ${isDark ? 'bg-border' : 'bg-border-light'}`} />

        <div className={`text-[10px] px-2 font-medium ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
          <Minus size={10} className="inline mr-0.5" />
          {toolMode.charAt(0).toUpperCase() + toolMode.slice(1)}
        </div>
      </div>
    </div>
  );
});

Toolbar.displayName = 'Toolbar';
