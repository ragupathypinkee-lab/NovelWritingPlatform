import { motion } from 'framer-motion';
import { useParams, Link, Navigate } from 'react-router-dom';
import {
  ArrowLeft,
  Target,
  Zap,
  BookOpen,
  AlertTriangle,
  MessageSquare,
  ChevronRight,
  Layers
} from 'lucide-react';
import { getStageById } from '../data/workflowData';

export function StagePage() {
  const { id } = useParams<{ id: string }>();
  const stageId = parseInt(id || '0', 10);
  const stage = getStageById(stageId);

  if (!stage) {
    return <Navigate to="/" replace />;
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const }
    }
  };

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="space-y-8"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex items-center gap-4">
        <Link
          to="/"
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回首页</span>
        </Link>
      </motion.div>

      {/* Stage Header */}
      <motion.div variants={itemVariants} className="glass-card p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-4xl font-display font-bold text-accent-primary">
                {String(stage.id).padStart(2, '0')}
              </span>
              <div className="h-8 w-px bg-border" />
              <span className="text-lg text-text-secondary">共 9 个阶段</span>
            </div>
            <h1 className="text-3xl font-display font-bold text-text-primary mb-3">
              {stage.title}
            </h1>
            <p className="text-text-secondary text-lg max-w-2xl">
              {stage.description}
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-accent-primary/10 border border-accent-primary/20 rounded-full">
            <MessageSquare className="w-4 h-4 text-accent-primary" />
            <span className="text-sm text-accent-primary font-medium">
              {stage.prompts.length} 个提示词
            </span>
          </div>
        </div>
      </motion.div>

      {/* System Instruction */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-accent-primary" />
          SYSTEM 指令
        </h2>
        <div className="grid grid-cols-2 gap-4">
          {/* Positioning */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent-primary/10 flex items-center justify-center">
                <Target className="w-5 h-5 text-accent-primary" />
              </div>
              <h3 className="font-semibold text-text-primary">角色定位</h3>
            </div>
            <div className="space-y-3">
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">名称</span>
                <p className="text-text-primary font-medium">
                  {stage.systemInstruction.positioning.name}
                </p>
              </div>
              <div>
                <span className="text-xs text-text-muted uppercase tracking-wider">任务</span>
                <p className="text-text-secondary text-sm">
                  {stage.systemInstruction.positioning.task}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Capabilities */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent-secondary/10 flex items-center justify-center">
                <Zap className="w-5 h-5 text-accent-secondary" />
              </div>
              <h3 className="font-semibold text-text-primary">核心能力</h3>
            </div>
            <ul className="space-y-2">
              {stage.systemInstruction.capabilities.map((capability, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-text-secondary text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary" />
                  {capability}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Knowledge */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent-success/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent-success" />
              </div>
              <h3 className="font-semibold text-text-primary">知识储备</h3>
            </div>
            <ul className="space-y-2">
              {stage.systemInstruction.knowledge.map((item, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-text-secondary text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-accent-success" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Constraints */}
          <motion.div
            variants={itemVariants}
            className="glass-card p-6 hover-lift"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-400" />
              </div>
              <h3 className="font-semibold text-text-primary">约束条件</h3>
            </div>
            <ul className="space-y-2">
              {stage.systemInstruction.constraints.map((constraint, index) => (
                <li
                  key={index}
                  className="flex items-center gap-2 text-text-secondary text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400" />
                  {constraint}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>

      {/* Prompts List */}
      <motion.div variants={itemVariants}>
        <h2 className="text-xl font-display font-bold text-text-primary mb-4 flex items-center gap-2">
          <Layers className="w-5 h-5 text-accent-primary" />
          提示词列表
        </h2>
        <div className="grid gap-4">
          {stage.prompts.map((prompt, index) => (
            <motion.div
              key={prompt.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 * index, duration: 0.4 }}
            >
              <Link
                to={`/prompt/${prompt.id}`}
                className="glass-card p-6 flex items-center justify-between group hover:border-accent-primary/50 transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-display font-bold text-text-muted group-hover:text-accent-primary transition-colors">
                    {prompt.id}
                  </span>
                  <div className="h-10 w-px bg-border" />
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors mb-1">
                      {prompt.name}
                    </h3>
                    <p className="text-text-secondary text-sm">
                      {prompt.purpose}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-text-muted group-hover:text-accent-primary group-hover:translate-x-1 transition-all" />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Navigation */}
      <motion.div
        variants={itemVariants}
        className="flex items-center justify-between pt-4"
      >
        {stageId > 1 ? (
          <Link
            to={`/stage/${stageId - 1}`}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            上一阶段
          </Link>
        ) : (
          <div />
        )}
        {stageId < 9 ? (
          <Link
            to={`/stage/${stageId + 1}`}
            className="btn-primary flex items-center gap-2"
          >
            下一阶段
            <ChevronRight className="w-4 h-4" />
          </Link>
        ) : (
          <Link
            to="/prompts"
            className="btn-primary flex items-center gap-2"
          >
            浏览提示词库
            <ChevronRight className="w-4 h-4" />
          </Link>
        )}
      </motion.div>
    </motion.div>
  );
}
