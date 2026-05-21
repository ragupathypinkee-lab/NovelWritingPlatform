import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Copy,
  Check,
  MessageSquare,
  Terminal,
  FileText,
  Lightbulb,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { getPromptById, getStageById } from '../data/workflowData';

export function PromptDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [copiedSystem, setCopiedSystem] = useState(false);
  const [copiedUser, setCopiedUser] = useState(false);

  const prompt = id ? getPromptById(id) : undefined;
  const stage = prompt ? getStageById(prompt.stageId) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!prompt || !stage) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center py-20"
      >
        <div className="text-6xl mb-4">🔍</div>
        <h2 className="text-2xl font-display font-bold text-text-primary mb-2">
          提示词未找到
        </h2>
        <p className="text-text-secondary mb-6">该提示词可能不存在或已被移除</p>
        <button
          onClick={() => navigate('/prompts')}
          className="btn-primary flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          返回提示词库
        </button>
      </motion.div>
    );
  }

  const handleCopySystem = async () => {
    const systemText = stage.systemInstruction
      ? `【角色定位】\n名称：${stage.systemInstruction.positioning.name}\n任务：${stage.systemInstruction.positioning.task}\n\n【核心能力】\n${stage.systemInstruction.capabilities.map(c => `- ${c}`).join('\n')}\n\n【知识领域】\n${stage.systemInstruction.knowledge.map(k => `- ${k}`).join('\n')}\n\n【约束条件】\n${stage.systemInstruction.constraints.map(c => `- ${c}`).join('\n')}`
      : '';
    
    if (systemText) {
      await navigator.clipboard.writeText(systemText);
      setCopiedSystem(true);
      setTimeout(() => setCopiedSystem(false), 2000);
    }
  };

  const handleCopyUser = async () => {
    if (prompt.userTemplate) {
      await navigator.clipboard.writeText(prompt.userTemplate);
      setCopiedUser(true);
      setTimeout(() => setCopiedUser(false), 2000);
    }
  };

  // 提取模板中的变量
  const extractVariables = (template: string): string[] => {
    const matches = template.match(/\{([^}]+)\}/g);
    return matches ? matches.map(m => m.slice(1, -1)) : [];
  };

  const variables = extractVariables(prompt.userTemplate || '');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Breadcrumb */}
      <motion.nav
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-2 text-sm text-text-muted"
      >
        <button
          onClick={() => navigate('/')}
          className="hover:text-accent-primary transition-colors"
        >
          首页
        </button>
        <ChevronRight className="w-4 h-4" />
        <button
          onClick={() => navigate('/prompts')}
          className="hover:text-accent-primary transition-colors"
        >
          提示词库
        </button>
        <ChevronRight className="w-4 h-4" />
        <button
          onClick={() => navigate(`/stage/${stage.id}`)}
          className="hover:text-accent-primary transition-colors"
        >
          {stage.name}
        </button>
        <ChevronRight className="w-4 h-4" />
        <span className="text-text-primary">{prompt.name}</span>
      </motion.nav>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card p-8"
      >
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-3 py-1 bg-accent-primary/10 text-accent-primary text-sm font-medium rounded-full">
                阶段 {stage.id}
              </span>
              <span className="px-3 py-1 bg-card border border-border text-text-secondary text-sm rounded-full">
                {prompt.id}
              </span>
            </div>
            <h1 className="text-3xl font-display font-bold text-text-primary mb-2">
              {prompt.name}
            </h1>
            <p className="text-text-secondary text-lg">{prompt.purpose}</p>
          </div>
          <button
            onClick={() => navigate(-1)}
            className="btn-secondary flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            返回
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => navigate('/generator')}
            className="btn-primary flex items-center gap-2"
          >
            <Lightbulb className="w-4 h-4" />
            使用此提示词生成
          </button>
        </div>
      </motion.div>

      {/* SYSTEM Instruction */}
      {stage.systemInstruction && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card overflow-hidden"
        >
          <div className="flex items-center justify-between p-6 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-accent-primary/10 flex items-center justify-center">
                <Terminal className="w-5 h-5 text-accent-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-text-primary">SYSTEM 指令</h2>
                <p className="text-sm text-text-secondary">发送给AI的系统角色设定</p>
              </div>
            </div>
            <button
              onClick={handleCopySystem}
              className="btn-secondary flex items-center gap-2"
            >
              {copiedSystem ? (
                <>
                  <Check className="w-4 h-4 text-accent-success" />
                  <span className="text-accent-success">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  复制SYSTEM指令
                </>
              )}
            </button>
          </div>
          <div className="p-6 bg-[#0d0d12]">
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-accent-primary mb-2">【角色定位】</h3>
                <div className="space-y-1 text-text-secondary">
                  <p><span className="text-text-muted">名称：</span>{stage.systemInstruction.positioning.name}</p>
                  <p><span className="text-text-muted">任务：</span>{stage.systemInstruction.positioning.task}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-medium text-accent-primary mb-2">【核心能力】</h3>
                <ul className="space-y-1">
                  {stage.systemInstruction.capabilities.map((cap, idx) => (
                    <li key={idx} className="text-text-secondary flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/50" />
                      {cap}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-accent-primary mb-2">【知识领域】</h3>
                <ul className="space-y-1">
                  {stage.systemInstruction.knowledge.map((know, idx) => (
                    <li key={idx} className="text-text-secondary flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-secondary/50" />
                      {know}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="text-sm font-medium text-accent-primary mb-2">【约束条件】</h3>
                <ul className="space-y-1">
                  {stage.systemInstruction.constraints.map((cons, idx) => (
                    <li key={idx} className="text-text-secondary flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent-warning/50" />
                      {cons}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* USER Template */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card overflow-hidden"
      >
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-accent-secondary/10 flex items-center justify-center">
              <MessageSquare className="w-5 h-5 text-accent-secondary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">USER 指令模板</h2>
              <p className="text-sm text-text-secondary">需要填写的提示词模板</p>
            </div>
          </div>
          <button
            onClick={handleCopyUser}
            className="btn-secondary flex items-center gap-2"
          >
            {copiedUser ? (
              <>
                <Check className="w-4 h-4 text-accent-success" />
                <span className="text-accent-success">已复制</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                复制USER模板
              </>
            )}
          </button>
        </div>
        <div className="p-6">
          {variables.length > 0 && (
            <div className="mb-4 p-4 bg-accent-primary/5 border border-accent-primary/20 rounded-lg">
              <h3 className="text-sm font-medium text-accent-primary mb-2">模板变量</h3>
              <div className="flex flex-wrap gap-2">
                {variables.map((variable, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 bg-background border border-border rounded text-sm text-text-secondary"
                  >
                    {'{'}{variable}{'}'}
                  </span>
                ))}
              </div>
            </div>
          )}
          <pre className="code-block whitespace-pre-wrap font-mono text-sm text-text-secondary leading-relaxed">
            {prompt.userTemplate}
          </pre>
        </div>
      </motion.div>

      {/* Examples */}
      {(prompt.exampleInput || prompt.exampleOutput) && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card overflow-hidden"
        >
          <div className="flex items-center gap-3 p-6 border-b border-border">
            <div className="w-10 h-10 rounded-xl bg-accent-success/10 flex items-center justify-center">
              <FileText className="w-5 h-5 text-accent-success" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-text-primary">使用示例</h2>
              <p className="text-sm text-text-secondary">参考输入和预期输出</p>
            </div>
          </div>
          <div className="p-6 space-y-6">
            {prompt.exampleInput && (
              <div>
                <h3 className="text-sm font-medium text-accent-secondary mb-3">示例输入</h3>
                <div className="p-4 bg-background border border-border rounded-lg">
                  <p className="text-text-secondary text-sm whitespace-pre-wrap">
                    {prompt.exampleInput}
                  </p>
                </div>
              </div>
            )}
            {prompt.exampleOutput && (
              <div>
                <h3 className="text-sm font-medium text-accent-success mb-3">示例输出</h3>
                <div className="p-4 bg-background border border-border rounded-lg">
                  <p className="text-text-secondary text-sm whitespace-pre-wrap">
                    {prompt.exampleOutput}
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* Usage Tips */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6"
      >
        <h2 className="text-lg font-semibold text-text-primary mb-4">使用建议</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-medium text-text-primary mb-2">1. 复制SYSTEM指令</h3>
            <p className="text-sm text-text-secondary">
              将SYSTEM指令作为AI的角色设定，帮助AI理解它在创作流程中的定位
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-medium text-text-primary mb-2">2. 填写模板变量</h3>
            <p className="text-sm text-text-secondary">
              将{'{变量}'}替换为你的实际内容，确保信息完整准确
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-medium text-text-primary mb-2">3. 参考示例格式</h3>
            <p className="text-sm text-text-secondary">
              按照示例的格式组织你的输入，可以获得更好的输出效果
            </p>
          </div>
          <div className="p-4 bg-background rounded-lg border border-border">
            <h3 className="font-medium text-text-primary mb-2">4. 迭代优化</h3>
            <p className="text-sm text-text-secondary">
              根据输出结果调整输入，多轮对话可以获得更满意的结果
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
