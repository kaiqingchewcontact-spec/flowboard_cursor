import { memo, useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import {
  Play,
  Square,
  Zap,
  X,
  Waves,
  TreePine,
  CloudRain,
  Flame,
  Music2,
} from 'lucide-react';
import { useAppStore } from '../../store';

const ambientSounds = [
  { id: 'rain', label: 'Rain', icon: CloudRain },
  { id: 'forest', label: 'Forest', icon: TreePine },
  { id: 'ocean', label: 'Ocean', icon: Waves },
  { id: 'fire', label: 'Fireplace', icon: Flame },
  { id: 'lofi', label: 'Lo-fi', icon: Music2 },
];

export const FlowMode = memo(() => {
  const { flowSession, startFlowSession, stopFlowSession, updateFlowSession, theme } = useAppStore();
  const [showPanel, setShowPanel] = useState(false);

  const isDark = theme === 'dark';
  const phaseTotalSeconds =
    flowSession.currentPhase === 'focus'
      ? flowSession.pomodoroMinutes * 60
      : flowSession.breakMinutes * 60;

  const subscribeClock = useCallback(
    (onStoreChange: () => void) => {
      if (!flowSession.isActive || flowSession.startTime == null) {
        return () => {};
      }
      const id = setInterval(onStoreChange, 1000);
      return () => clearInterval(id);
    },
    [flowSession.isActive, flowSession.startTime]
  );

  const now = useSyncExternalStore(subscribeClock, () => Date.now(), () => Date.now());

  const elapsed =
    flowSession.isActive && flowSession.startTime != null
      ? Math.floor((now - flowSession.startTime) / 1000)
      : 0;

  const progress = flowSession.isActive ? Math.min(elapsed / phaseTotalSeconds, 1) : 0;
  const remainingSeconds = Math.max(phaseTotalSeconds - elapsed, 0);
  const minutes = Math.floor(remainingSeconds / 60);
  const seconds = remainingSeconds % 60;

  useEffect(() => {
    if (!flowSession.isActive || flowSession.startTime == null) return;
    if (elapsed < phaseTotalSeconds) return;

    if (flowSession.currentPhase === 'focus') {
      updateFlowSession({ currentPhase: 'break', startTime: Date.now() });
    } else {
      stopFlowSession();
    }
  }, [
    elapsed,
    phaseTotalSeconds,
    flowSession.isActive,
    flowSession.startTime,
    flowSession.currentPhase,
    updateFlowSession,
    stopFlowSession,
  ]);

  const toggleSession = useCallback(() => {
    if (flowSession.isActive) {
      stopFlowSession();
    } else {
      startFlowSession();
    }
  }, [flowSession.isActive, startFlowSession, stopFlowSession]);

  return (
    <>
      {/* Flow Mode toggle button */}
      <button
        onClick={() => setShowPanel(!showPanel)}
        className={`
          fixed top-4 right-4 z-50 flex items-center gap-2 px-3 py-2 rounded-xl transition-all
          ${isDark ? 'bg-surface/90 border border-border' : 'bg-surface-light/90 border border-border-light'}
          backdrop-blur-xl
          ${flowSession.isActive ? 'animate-pulse-glow' : ''}
        `}
      >
        <Zap size={14} className={flowSession.isActive ? 'text-flow-green' : 'text-accent'} />
        <span className={`text-xs font-medium ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
          {flowSession.isActive ? `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}` : 'Flow'}
        </span>
        {flowSession.isActive && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${
            flowSession.currentPhase === 'focus' ? 'bg-flow-green/20 text-flow-green' : 'bg-amber-500/20 text-amber-400'
          }`}>
            {flowSession.currentPhase === 'focus' ? 'Focus' : 'Break'}
          </span>
        )}
      </button>

      {/* Flow Mode Panel */}
      {showPanel && (
        <div
          className={`
            fixed top-16 right-4 z-50 w-72 rounded-2xl overflow-hidden animate-fade-in
            ${isDark ? 'bg-surface border border-border shadow-[0_8px_40px_rgba(0,0,0,0.5)]' : 'bg-surface-light border border-border-light shadow-[0_8px_40px_rgba(0,0,0,0.15)]'}
          `}
        >
          <div className={`p-4 ${isDark ? 'bg-gradient-to-b from-accent/10 to-transparent' : 'bg-gradient-to-b from-accent/5 to-transparent'}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className={`text-sm font-bold ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
                ⚡ Flow State Mode
              </h3>
              <button onClick={() => setShowPanel(false)} className={isDark ? 'text-text-secondary' : 'text-text-secondary-light'}>
                <X size={14} />
              </button>
            </div>

            {/* Timer circle */}
            <div className="flex justify-center mb-4">
              <div className="relative w-32 h-32">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke={isDark ? '#1c1c2e' : '#e5e5ea'} strokeWidth="4" />
                  <circle
                    cx="50" cy="50" r="44"
                    fill="none"
                    stroke={flowSession.currentPhase === 'focus' ? '#10b981' : '#f59e0b'}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray={`${progress * 276.5} 276.5`}
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className={`text-2xl font-bold tabular-nums ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
                    {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                  </span>
                  <span className={`text-[10px] ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                    {flowSession.currentPhase === 'focus' ? 'Focus Time' : 'Break Time'}
                  </span>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-3 mb-4">
              <button
                onClick={toggleSession}
                className={`
                  flex items-center gap-2 px-5 py-2 rounded-xl font-medium text-sm transition-all
                  ${flowSession.isActive
                    ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    : 'bg-flow-green/20 text-flow-green hover:bg-flow-green/30'
                  }
                `}
              >
                {flowSession.isActive ? (
                  <><Square size={14} /> Stop</>
                ) : (
                  <><Play size={14} /> Start</>
                )}
              </button>
            </div>

            {/* Duration picker */}
            <div className="mb-4">
              <div className={`text-xs mb-2 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                Focus: {flowSession.pomodoroMinutes} min | Break: {flowSession.breakMinutes} min
              </div>
              <div className="flex gap-1">
                {[15, 25, 45, 60].map((m) => (
                  <button
                    key={m}
                    onClick={() => updateFlowSession({ pomodoroMinutes: m })}
                    className={`
                      flex-1 py-1.5 rounded-lg text-xs font-medium transition-all
                      ${flowSession.pomodoroMinutes === m
                        ? 'bg-accent text-white'
                        : isDark ? 'bg-canvas-bg text-text-secondary hover:text-text-primary' : 'bg-gray-100 text-text-secondary-light hover:text-text-primary-light'
                      }
                    `}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>

            {/* Ambient sounds */}
            <div>
              <div className={`text-xs font-medium mb-2 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                🎵 Ambient Sounds
              </div>
              <div className="flex gap-1.5">
                {ambientSounds.map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => updateFlowSession({ ambientSound: flowSession.ambientSound === id ? null : id })}
                    className={`
                      flex flex-col items-center gap-1 flex-1 py-2 rounded-lg text-[10px] transition-all
                      ${flowSession.ambientSound === id
                        ? 'bg-accent/20 text-accent'
                        : isDark ? 'bg-canvas-bg text-text-secondary hover:text-text-primary' : 'bg-gray-100 text-text-secondary-light hover:text-text-primary-light'
                      }
                    `}
                  >
                    <Icon size={14} />
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            <div className={`mt-4 pt-3 border-t ${isDark ? 'border-border' : 'border-border-light'}`}>
              <div className={`text-[10px] flex justify-between ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                <span>Sessions today: {flowSession.sessionsCompleted}</span>
                <span>
                  Total focus: {flowSession.sessionsCompleted * flowSession.pomodoroMinutes}m
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Full-screen flow overlay */}
      {flowSession.isActive && (
        <div className="fixed inset-0 z-[5] pointer-events-none">
          <div
            className="absolute inset-0 transition-all duration-[3000ms]"
            style={{
              background: flowSession.currentPhase === 'focus'
                ? 'radial-gradient(ellipse at center, transparent 60%, rgba(16,185,129,0.03) 100%)'
                : 'radial-gradient(ellipse at center, transparent 60%, rgba(245,158,11,0.03) 100%)',
            }}
          />
        </div>
      )}
    </>
  );
});

FlowMode.displayName = 'FlowMode';
