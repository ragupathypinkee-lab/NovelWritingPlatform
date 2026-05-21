import { motion } from 'framer-motion';
import { BookOpen, Lightbulb, MessageSquare, Terminal, ArrowRight } from 'lucide-react';

export function GuidePage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      {/* Header */}
      <div className="text-center py-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent-primary/10 border border-accent-primary/20 rounded-full mb-4"
        >
          <BookOpen className="w-4 h-4 text-accent-primary" />
          <span className="text-sm text-accent-primary font-medium">使用指南</span>
        </motion.div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-display font-bold text-text-primary mb-2"
        >
          如何使用 归梦创作平台
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-text-secondary"
        >
          掌握系统化的小说创作 AI 工作流
        </motion.p>
      </div>

      {/* Overview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-8"
      >
        <h2 className="text-xl font-display font-bold text-text-primary mb-4">
          什么是 归梦创作平台？
        </h2>
        <p className="text-text-secondary leading-relaxed mb-6">
          归梦创作平台是一个系统化的小说创作辅助工具，基于 DeepSeek 大模型的强大能力，
          为网文作者提供从灵感选题到修改润色的全流程 AI 辅助。通过精心设计的 9 个创作阶段和 42 个专项提示词，
          帮助作者高效完成小说创作。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center mb-3">
              <Terminal className="w-5 h-5 text-accent-primary" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">SYSTEM 指令</h3>
            <p className="text-sm text-text-secondary">
              定义 AI 的角色定位、核心能力和约束条件
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="w-10 h-10 rounded-xl bg-accent-secondary/10 flex items-center justify-center mb-3">
              <MessageSquare className="w-5 h-5 text-accent-secondary" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">USER 模板</h3>
            <p className="text-sm text-text-secondary">
              结构化的问题描述和输出要求
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <div className="w-10 h-10 rounded-xl bg-accent-success/10 flex items-center justify-center mb-3">
              <Lightbulb className="w-5 h-5 text-accent-success" />
            </div>
            <h3 className="font-semibold text-text-primary mb-2">工作流生成器</h3>
            <p className="text-sm text-text-secondary">
              一键生成完整的 SYSTEM + USER 指令
            </p>
          </div>
        </div>
      </motion.div>

      {/* Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-8"
      >
        <h2 className="text-xl font-display font-bold text-text-primary mb-6">
          使用步骤
        </h2>
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
              <span className="text-accent-primary font-bold">1</span>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-2">选择创作阶段</h3>
              <p className="text-text-secondary text-sm">
                根据你当前的创作进度，选择对应的阶段。从灵感选题到修改润色，共 9 个阶段覆盖创作全流程。
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
              <span className="text-accent-primary font-bold">2</span>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-2">挑选提示词</h3>
              <p className="text-text-secondary text-sm">
                每个阶段包含多个专项提示词，根据你的具体需求选择合适的提示词。
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
              <span className="text-accent-primary font-bold">3</span>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-2">使用工作流生成器</h3>
              <p className="text-text-secondary text-sm">
                进入生成器页面，选择阶段和提示词，填写模板变量，一键生成完整指令。
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
              <span className="text-accent-primary font-bold">4</span>
            </div>
            <div>
              <h3 className="font-semibold text-text-primary mb-2">复制到 DeepSeek</h3>
              <p className="text-text-secondary text-sm">
                将生成的 SYSTEM 指令和 USER 指令复制到 DeepSeek 官网使用，获取 AI 辅助创作结果。
              </p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="glass-card p-8"
      >
        <h2 className="text-xl font-display font-bold text-text-primary mb-4">
          使用技巧
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-accent-primary" />
              迭代优化
            </h3>
            <p className="text-sm text-text-secondary">
              AI 的输出可能需要多轮调整，根据结果不断优化你的输入描述。
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-accent-primary" />
              保持上下文
            </h3>
            <p className="text-sm text-text-secondary">
              在同一会话中持续使用 SYSTEM 指令，让 AI 保持对项目的整体理解。
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-accent-primary" />
              灵活调整
            </h3>
            <p className="text-sm text-text-secondary">
              提示词模板是参考，根据实际需求灵活调整变量和描述。
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-semibold text-text-primary mb-2 flex items-center gap-2">
              <ArrowRight className="w-4 h-4 text-accent-primary" />
              保存结果
            </h3>
            <p className="text-sm text-text-secondary">
              将 AI 生成的内容保存到创作文档中，作为后续创作的参考。
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
