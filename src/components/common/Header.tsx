import { memo, useCallback, useRef } from 'react';
import {
  Sun,
  Moon,
  Download,
  Upload,
  ImageDown,
  ZoomIn,
  ZoomOut,
  Maximize2,
} from 'lucide-react';
import { useAppStore } from '../../store';

interface HeaderProps {
  onExportPNG: () => void;
  onExportJSON: () => void;
  onImportJSON: (json: string) => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onFitView: () => void;
}

export const Header = memo(({ onExportPNG, onExportJSON, onImportJSON, onZoomIn, onZoomOut, onFitView }: HeaderProps) => {
  const { theme, setTheme, sidebarOpen, boards, activeBoardId, renameBoard } = useAppStore();
  const isDark = theme === 'dark';
  const fileRef = useRef<HTMLInputElement>(null);

  const activeBoard = boards.find((b) => b.id === activeBoardId);

  const toggleTheme = useCallback(() => {
    setTheme(isDark ? 'light' : 'dark');
  }, [isDark, setTheme]);

  const handleImport = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const content = ev.target?.result as string;
        onImportJSON(content);
      };
      reader.readAsText(file);
      e.target.value = '';
    },
    [onImportJSON]
  );

  return (
    <div
      className={`
        fixed top-0 z-30 h-12 flex items-center gap-2 px-3 transition-all duration-300
        ${sidebarOpen ? 'left-72' : 'left-14'}
        right-24
      `}
    >
      {/* Board name */}
      {activeBoard && (
        <input
          className={`
            text-sm font-semibold bg-transparent border-none outline-none w-40
            ${isDark ? 'text-text-primary placeholder:text-text-secondary' : 'text-text-primary-light placeholder:text-text-secondary-light'}
          `}
          value={activeBoard.name}
          onChange={(e) => renameBoard(activeBoard.id, e.target.value)}
          placeholder="Board name..."
        />
      )}

      <div className="flex-1" />

      {/* Zoom controls */}
      <div className={`flex items-center gap-0.5 rounded-lg px-1 py-0.5 ${isDark ? 'bg-surface/80' : 'bg-surface-light/80'} backdrop-blur-sm`}>
        <button onClick={onZoomOut} className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <ZoomOut size={14} />
        </button>
        <button onClick={onFitView} className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <Maximize2 size={14} />
        </button>
        <button onClick={onZoomIn} className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <ZoomIn size={14} />
        </button>
      </div>

      {/* Actions */}
      <div className={`flex items-center gap-0.5 rounded-lg px-1 py-0.5 ${isDark ? 'bg-surface/80' : 'bg-surface-light/80'} backdrop-blur-sm`}>
        <button onClick={onExportPNG} title="Export as PNG" className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <ImageDown size={14} />
        </button>
        <button onClick={onExportJSON} title="Export as JSON" className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <Download size={14} />
        </button>
        <button onClick={() => fileRef.current?.click()} title="Import JSON" className={`p-1.5 rounded-md transition-colors ${isDark ? 'text-text-secondary hover:text-text-primary hover:bg-surface-hover' : 'text-text-secondary-light hover:text-text-primary-light hover:bg-surface-hover-light'}`}>
          <Upload size={14} />
        </button>
        <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
      </div>

      {/* Theme toggle */}
      <button
        onClick={toggleTheme}
        className={`p-2 rounded-xl transition-all ${isDark ? 'bg-surface/80 text-text-secondary hover:text-amber-400' : 'bg-surface-light/80 text-text-secondary-light hover:text-indigo-600'} backdrop-blur-sm`}
      >
        {isDark ? <Sun size={14} /> : <Moon size={14} />}
      </button>
    </div>
  );
});

Header.displayName = 'Header';
