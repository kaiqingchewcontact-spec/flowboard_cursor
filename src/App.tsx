import { useEffect } from 'react';
import { ReactFlowProvider } from '@xyflow/react';
import { Canvas } from './components/Canvas';
import { useAppStore } from './store';

export default function App() {
  const theme = useAppStore((s) => s.theme);
  const setToolMode = useAppStore((s) => s.setToolMode);

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      
      const keyMap: Record<string, () => void> = {
        v: () => setToolMode('select'),
        h: () => setToolMode('pan'),
        s: () => setToolMode('stickyNote'),
        t: () => setToolMode('taskCard'),
        r: () => setToolMode('shape'),
        x: () => setToolMode('text'),
        c: () => setToolMode('connector'),
      };

      const action = keyMap[e.key.toLowerCase()];
      if (action && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        action();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [setToolMode]);

  return (
    <ReactFlowProvider>
      <Canvas />
    </ReactFlowProvider>
  );
}
