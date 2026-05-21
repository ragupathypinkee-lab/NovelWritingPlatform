import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Layers, 
  MessageSquare, 
  Zap, 
  ArrowRight,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { stages } from '../data/workflowData';

export function HomePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Hero Section */}
      <div className="text-center py-12">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent-primary/10 border border-accent-primary/20 rounded-full mb-6"
        >
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <span className="text-sm text-accent-primary font-medium">基于 DeepSeek 大模型</span>
        </motion.div>
        
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-5xl font-display font-bold mb-4"
        >
          <span className="gradient-text">小说创作 AI 工作流</span>
        </motion.h1>
        
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xl text-text-secondary max-w-2xl mx-auto"
        >
          系统化的小说创作指南，从灵感选题到修改润色，9个阶段、42个专项提示词，
          助你高效完成小说创作
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex items-center justify-center gap-4 mt-8"
        >
          <Link to="/prompts" className="btn-primary flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            浏览提示词库
          </Link>
          <Link to="/generator" className="btn-secondary flex items-center gap-2">
            <Zap className="w-5 h-5" />
            工作流生成器
          </Link>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="grid grid-cols-3 gap-6"
      >
        <div className="glass-card p-6 text-center hover-lift">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent-primary/10 flex items-center justify-center">
            <Layers className="w-6 h-6 text-accent-primary" />
          </div>
          <div className="text-3xl font-display font-bold text-text-primary mb-1">9</div>
          <div className="text-text-secondary">创作阶段</div>
        </div>
        <div className="glass-card p-6 text-center hover-lift">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent-secondary/10 flex items-center justify-center">
            <MessageSquare className="w-6 h-6 text-accent-secondary" />
          </div>
          <div className="text-3xl font-display font-bold text-text-primary mb-1">42</div>
          <div className="text-text-secondary">专项提示词</div>
        </div>
        <div className="glass-card p-6 text-center hover-lift">
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent-success/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-accent-success" />
          </div>
          <div className="text-3xl font-display font-bold text-text-primary mb-1">100%</div>
          <div className="text-text-secondary">流程覆盖</div>
        </div>
      </motion.div>

      {/* Quick Start */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="glass-card p-8"
      >
        <h2 className="text-2xl font-display font-bold text-text-primary mb-6">快速开始</h2>
        <div className="grid grid-cols-2 gap-6">
          <Link to="/stage/1" className="group p-6 bg-background border border-border rounded-xl hover:border-accent-primary/50 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-accent-primary font-medium">阶段 1</span>
              <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">灵感与选题</h3>
            <p className="text-text-secondary text-sm">从创意激发到选题验证，找到你的创作方向</p>
          </Link>
          <Link to="/prompts" className="group p-6 bg-background border border-border rounded-xl hover:border-accent-primary/50 transition-all duration-200">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-accent-secondary font-medium">提示词库</span>
              <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent-secondary transition-colors" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">专项技巧</h3>
            <p className="text-text-secondary text-sm">42个精心设计的提示词，覆盖创作全流程</p>
          </Link>
        </div>
      </motion.div>

      {/* Stages Overview */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <h2 className="text-2xl font-display font-bold text-text-primary mb-6">创作阶段概览</h2>
        <div className="grid grid-cols-3 gap-4">
          {stages.slice(0, 6).map((stage) => (
            <Link
              key={stage.id}
              to={`/stage/${stage.id}`}
              className="glass-card p-5 hover-lift group"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-2xl font-display font-bold text-text-muted group-hover:text-accent-primary transition-colors">
                  {String(stage.id).padStart(2, '0')}
                </span>
                <span className="text-xs text-text-muted bg-background px-2 py-1 rounded">
                  {stage.prompts.length} 提示词
                </span>
              </div>
              <h3 className="font-semibold text-text-primary mb-1">{stage.name}</h3>
              <p className="text-sm text-text-secondary line-clamp-2">{stage.description}</p>
            </Link>
          ))}
        </div>
        <div className="mt-4 text-center">
          <Link to="/stage/7" className="text-accent-primary hover:underline text-sm">
            查看全部 9 个阶段 →
          </Link>
        </div>
      </motion.div>
    </motion.div>
  );
}
