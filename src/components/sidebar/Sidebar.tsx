import { memo, useCallback } from 'react';
import {
  LayoutDashboard,
  FileStack,
  Settings2,
  Plus,
  Trash2,
  ChevronRight,
  ChevronLeft,
  Crown,
  Sparkles,
} from 'lucide-react';
import { useAppStore } from '../../store';
import { templates } from '../../utils/templates';

export const Sidebar = memo(() => {
  const {
    boards, activeBoardId, sidebarOpen, sidebarTab, theme, isPremium,
    toggleSidebar, setSidebarTab, createBoard, deleteBoard, setActiveBoard, loadTemplate,
  } = useAppStore();

  const isDark = theme === 'dark';

  const tabItems = [
    { key: 'boards' as const, icon: LayoutDashboard, label: 'Boards' },
    { key: 'templates' as const, icon: FileStack, label: 'Templates' },
    { key: 'properties' as const, icon: Settings2, label: 'Settings' },
  ];

  const handleCreateBoard = useCallback(() => {
    createBoard('New Board');
  }, [createBoard]);

  const handleLoadTemplate = useCallback(
    (t: (typeof templates)[0]) => {
      const reIdNodes = t.nodes.map((n) => ({ ...n }));
      loadTemplate(reIdNodes, t.edges, t.name);
    },
    [loadTemplate]
  );

  return (
    <>
      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className={`
          fixed top-4 left-4 z-50 flex items-center justify-center w-9 h-9 rounded-xl transition-all
          ${isDark ? 'bg-surface/90 border border-border text-text-secondary hover:text-text-primary' : 'bg-surface-light/90 border border-border-light text-text-secondary-light hover:text-text-primary-light'}
          backdrop-blur-xl
        `}
      >
        {sidebarOpen ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>

      {/* Sidebar panel */}
      <div
        className={`
          fixed top-0 left-0 h-full z-40 transition-all duration-300 ease-out
          ${sidebarOpen ? 'w-72 translate-x-0' : 'w-72 -translate-x-full'}
          ${isDark ? 'bg-surface/95 border-r border-border' : 'bg-surface-light/95 border-r border-border-light'}
          backdrop-blur-xl
        `}
      >
        {/* Logo */}
        <div className="pt-5 px-5 pb-3 flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-accent to-flow-teal flex items-center justify-center">
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <h1 className={`text-base font-bold tracking-tight ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
              Flowboard
            </h1>
            <p className={`text-[10px] -mt-0.5 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
              Infinite Flow Canvas
            </p>
          </div>
          {isPremium && (
            <span className="ml-auto flex items-center gap-1 text-[10px] font-semibold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded-full">
              <Crown size={10} /> PRO
            </span>
          )}
        </div>

        {/* Tabs */}
        <div className={`flex mx-4 rounded-xl p-0.5 ${isDark ? 'bg-canvas-bg' : 'bg-gray-100'}`}>
          {tabItems.map(({ key, icon: Icon, label }) => (
            <button
              key={key}
              onClick={() => setSidebarTab(key)}
              className={`
                flex-1 flex items-center justify-center gap-1.5 py-2 text-xs font-medium rounded-lg transition-all
                ${sidebarTab === key
                  ? `${isDark ? 'bg-surface text-text-primary shadow-sm' : 'bg-white text-text-primary-light shadow-sm'}`
                  : `${isDark ? 'text-text-secondary hover:text-text-primary' : 'text-text-secondary-light hover:text-text-primary-light'}`
                }
              `}
            >
              <Icon size={13} />
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="px-4 pt-4 pb-20 overflow-y-auto h-[calc(100%-120px)]">
          {sidebarTab === 'boards' && (
            <div className="space-y-2">
              <button
                onClick={handleCreateBoard}
                className={`
                  w-full flex items-center gap-2 px-3 py-2.5 rounded-xl border-2 border-dashed transition-all
                  ${isDark ? 'border-border text-text-secondary hover:border-accent hover:text-accent' : 'border-border-light text-text-secondary-light hover:border-accent hover:text-accent'}
                `}
              >
                <Plus size={14} />
                <span className="text-sm font-medium">New Board</span>
              </button>

              {boards.map((board) => (
                <div
                  key={board.id}
                  onClick={() => setActiveBoard(board.id)}
                  className={`
                    group flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer transition-all
                    ${activeBoardId === board.id
                      ? `${isDark ? 'bg-accent/10 border border-accent/30' : 'bg-accent/5 border border-accent/20'}`
                      : `${isDark ? 'hover:bg-surface-hover' : 'hover:bg-surface-hover-light'} border border-transparent`
                    }
                  `}
                >
                  <div className={`
                    w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold
                    ${activeBoardId === board.id ? 'bg-accent text-white' : isDark ? 'bg-canvas-bg text-text-secondary' : 'bg-gray-100 text-text-secondary-light'}
                  `}>
                    {board.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className={`text-sm font-medium truncate ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
                      {board.name}
                    </div>
                    <div className={`text-[10px] ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                      {board.nodes.length} elements
                    </div>
                  </div>
                  {boards.length > 1 && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteBoard(board.id);
                      }}
                      className="opacity-0 group-hover:opacity-100 p-1 rounded text-red-400 hover:text-red-300 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}

          {sidebarTab === 'templates' && (
            <div className="space-y-2">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => handleLoadTemplate(t)}
                  className={`
                    w-full text-left flex items-start gap-3 px-3 py-3 rounded-xl transition-all
                    ${isDark ? 'hover:bg-surface-hover' : 'hover:bg-surface-hover-light'}
                  `}
                >
                  <span className="text-xl mt-0.5">{t.icon}</span>
                  <div>
                    <div className={`text-sm font-medium ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>{t.name}</div>
                    <div className={`text-xs ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>{t.description}</div>
                    <span className="inline-block mt-1 text-[10px] font-medium text-accent bg-accent/10 px-1.5 py-0.5 rounded">
                      {t.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}

          {sidebarTab === 'properties' && (
            <div className="space-y-4">
              <div>
                <h3 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                  About
                </h3>
                <div className={`text-sm ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
                  <strong>Flowboard</strong> — Your Infinite Flow Canvas
                </div>
                <div className={`text-xs mt-1 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                  Seamlessly blend freeform drawing, structured diagrams, sticky notes, tasks, and AI-assisted flow prompts on an infinite canvas optimized for creative productivity.
                </div>
              </div>
              <div>
                <h3 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                  Keyboard Shortcuts
                </h3>
                <div className="space-y-1.5">
                  {[
                    ['V', 'Select tool'],
                    ['H', 'Pan tool'],
                    ['S', 'Sticky note'],
                    ['T', 'Task card'],
                    ['R', 'Shape'],
                    ['X', 'Text'],
                    ['C', 'Connector'],
                    ['F', 'Flow mode'],
                    ['Del', 'Delete selected'],
                    ['⌘/Ctrl+Z', 'Undo'],
                  ].map(([key, label]) => (
                    <div key={key} className="flex items-center justify-between text-xs">
                      <span className={isDark ? 'text-text-secondary' : 'text-text-secondary-light'}>{label}</span>
                      <kbd className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${isDark ? 'bg-canvas-bg text-text-primary border border-border' : 'bg-gray-100 text-text-primary-light border border-border-light'}`}>
                        {key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                  Subscription
                </h3>
                <div className={`p-3 rounded-xl ${isDark ? 'bg-canvas-bg border border-border' : 'bg-gray-50 border border-border-light'}`}>
                  <div className="flex items-center gap-2 mb-2">
                    <Crown size={16} className="text-amber-400" />
                    <span className={`text-sm font-semibold ${isDark ? 'text-text-primary' : 'text-text-primary-light'}`}>
                      {isPremium ? 'Pro Plan Active' : 'Free Plan'}
                    </span>
                  </div>
                  <p className={`text-xs ${isDark ? 'text-text-secondary' : 'text-text-secondary-light'}`}>
                    {isPremium
                      ? 'Unlimited boards, exports, advanced AI, cloud sync, and premium themes.'
                      : 'Upgrade for unlimited boards, AI features, cloud sync, and more.'}
                  </p>
                  {!isPremium && (
                    <div className="mt-2 text-xs">
                      <span className="font-bold text-accent">$4.99/mo</span>
                      <span className={isDark ? 'text-text-secondary' : 'text-text-secondary-light'}> or </span>
                      <span className="font-bold text-accent">$49/yr</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
});

Sidebar.displayName = 'Sidebar';
