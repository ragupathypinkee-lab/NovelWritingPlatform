import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Layers, 
  MessageSquare, 
  Zap, 
  BookOpen,
  Sparkles
} from 'lucide-react';
import { stages } from '../../data/workflowData';

export function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-card border-r border-border z-50 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-display font-bold text-lg text-text-primary">归梦工作室</h1>
            <p className="text-xs text-text-muted">创作平台</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin p-4 space-y-6">
        {/* Main Links */}
        <div className="space-y-1">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                  : 'text-text-secondary hover:bg-card/80 hover:text-text-primary'
              }`
            }
          >
            <Home className="w-5 h-5" />
            <span className="font-medium">首页</span>
          </NavLink>

          <NavLink
            to="/prompts"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                  : 'text-text-secondary hover:bg-card/80 hover:text-text-primary'
              }`
            }
          >
            <MessageSquare className="w-5 h-5" />
            <span className="font-medium">提示词库</span>
            <span className="ml-auto text-xs bg-accent-primary/20 text-accent-primary px-2 py-0.5 rounded-full">
              42
            </span>
          </NavLink>

          <NavLink
            to="/generator"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                  : 'text-text-secondary hover:bg-card/80 hover:text-text-primary'
              }`
            }
          >
            <Zap className="w-5 h-5" />
            <span className="font-medium">生成器</span>
          </NavLink>

          <NavLink
            to="/guide"
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                  : 'text-text-secondary hover:bg-card/80 hover:text-text-primary'
              }`
            }
          >
            <BookOpen className="w-5 h-5" />
            <span className="font-medium">使用指南</span>
          </NavLink>
        </div>

        {/* Stages */}
        <div>
          <h3 className="px-4 text-xs font-semibold text-text-muted uppercase tracking-wider mb-3">
            创作阶段
          </h3>
          <div className="space-y-1">
            {stages.map((stage) => (
              <NavLink
                key={stage.id}
                to={`/stage/${stage.id}`}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-2.5 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-accent-primary/10 text-accent-primary border border-accent-primary/20'
                      : 'text-text-secondary hover:bg-card/80 hover:text-text-primary'
                  }`
                }
              >
                <Layers className="w-4 h-4" />
                <span className="text-sm">{stage.name}</span>
                <span className="ml-auto text-xs text-text-muted">
                  {stage.id}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="text-xs text-text-muted text-center">
          <p>基于 DeepSeek 大模型</p>
          <p className="mt-1">小说创作 AI 工作流</p>
        </div>
      </div>
    </aside>
  );
}
