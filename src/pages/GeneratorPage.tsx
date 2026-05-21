import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowLeft,
  Check,
  Copy,
  Sparkles,
  Layers,
  MessageSquare,
  Terminal,
  Send,
  RotateCcw,
  ChevronRight
} from 'lucide-react';
import { stages, getPromptsByStage } from '../data/workflowData';
import type { Stage, Prompt } from '../types';

type Step = 1 | 2 | 3 | 4;

interface FormData {
  [key: string]: string;
}

export function GeneratorPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [formData, setFormData] = useState<FormData>({});
  const [copied, setCopied] = useState(false);
  const [generatedResult, setGeneratedResult] = useState('');

  // 提取模板中的变量
  const extractVariables = (template: string): string[] => {
    const matches = template.match(/\{([^}]+)\}/g);
    return matches ? [...new Set(matches.map(m => m.slice(1, -1)))] : [];
  };

  // 生成最终指令
  const generateResult = () => {
    if (!selectedStage || !selectedPrompt) return;

    let userContent = selectedPrompt.userTemplate || '';
    
    // 替换变量
    Object.entries(formData).forEach(([key, value]) => {
      const regex = new RegExp(`\\{${key}\\}`, 'g');
      userContent = userContent.replace(regex, value || `{${key}}`);
    });

    const systemText = selectedStage.systemInstruction
      ? `【角色定位】\n名称：${selectedStage.systemInstruction.positioning.name}\n任务：${selectedStage.systemInstruction.positioning.task}\n\n【核心能力】\n${selectedStage.systemInstruction.capabilities.map(c => `- ${c}`).join('\n')}\n\n【知识领域】\n${selectedStage.systemInstruction.knowledge.map(k => `- ${k}`).join('\n')}\n\n【约束条件】\n${selectedStage.systemInstruction.constraints.map(c => `- ${c}`).join('\n')}`
      : '';

    const result = `========== SYSTEM 指令 ==========\n\n${systemText}\n\n========== USER 指令 ==========\n\n${userContent}`;

    setGeneratedResult(result);
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedResult);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedStage(null);
    setSelectedPrompt(null);
    setFormData({});
    setGeneratedResult('');
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep((prev) => (prev + 1) as Step);
      if (currentStep === 3) {
        generateResult();
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as Step);
    }
  };

  const handleStageSelect = (stage: Stage) => {
    setSelectedStage(stage);
    setSelectedPrompt(null);
    setFormData({});
    handleNext();
  };

  const handlePromptSelect = (prompt: Prompt) => {
    setSelectedPrompt(prompt);
    setFormData({});
    handleNext();
  };

  const handleInputChange = (variable: string, value: string) => {
    setFormData((prev) => ({ ...prev, [variable]: value }));
  };

  const variables = selectedPrompt ? extractVariables(selectedPrompt.userTemplate || '') : [];

  const steps = [
    { id: 1, name: '选择阶段', icon: Layers },
    { id: 2, name: '选择提示词', icon: MessageSquare },
    { id: 3, name: '填写变量', icon: Send },
    { id: 4, name: '生成结果', icon: Sparkles },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center py-6">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent-primary/10 border border-accent-primary/20 rounded-full mb-4"
        >
          <Sparkles className="w-4 h-4 text-accent-primary" />
          <span className="text-sm text-accent-primary font-medium">工作流生成器</span>
        </motion.div>
        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-display font-bold text-text-primary mb-2"
        >
          生成完整AI指令
        </motion.h1>
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-text-secondary"
        >
          选择创作阶段和提示词，填写变量，一键生成完整的SYSTEM+USER指令
        </motion.p>
      </div>

      {/* Progress Steps */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isActive = currentStep === step.id;
            const isCompleted = currentStep > step.id;

            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <motion.div
                    animate={{
                      backgroundColor: isActive
                        ? '#4f46e5'
                        : isCompleted
                        ? '#10b981'
                        : '#151520',
                      borderColor: isActive
                        ? '#4f46e5'
                        : isCompleted
                        ? '#10b981'
                        : '#2a2a3a',
                    }}
                    className="w-12 h-12 rounded-xl flex items-center justify-center border-2 transition-colors duration-300"
                  >
                    {isCompleted ? (
                      <Check className="w-5 h-5 text-white" />
                    ) : (
                      <Icon
                        className={`w-5 h-5 ${
                          isActive ? 'text-white' : 'text-text-muted'
                        }`}
                      />
                    )}
                  </motion.div>
                  <span
                    className={`mt-2 text-sm font-medium ${
                      isActive
                        ? 'text-accent-primary'
                        : isCompleted
                        ? 'text-accent-success'
                        : 'text-text-muted'
                    }`}
                  >
                    {step.name}
                  </span>
                </div>
                {idx < steps.length - 1 && (
                  <div className="w-16 md:w-24 h-0.5 mx-2 bg-border">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: isCompleted ? '100%' : '0%',
                      }}
                      className="h-full bg-accent-success"
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Step Content */}
      <AnimatePresence mode="wait">
        {/* Step 1: Select Stage */}
        {currentStep === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-display font-bold text-text-primary">
              选择创作阶段
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {stages.map((stage, index) => (
                <motion.button
                  key={stage.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handleStageSelect(stage)}
                  className="glass-card p-6 text-left hover-lift group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl font-display font-bold text-text-muted group-hover:text-accent-primary transition-colors">
                      {String(stage.id).padStart(2, '0')}
                    </span>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
                  </div>
                  <h3 className="text-lg font-semibold text-text-primary mb-2">
                    {stage.name}
                  </h3>
                  <p className="text-sm text-text-secondary mb-3">
                    {stage.description}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-text-muted">
                    <MessageSquare className="w-3 h-3" />
                    <span>{stage.prompts.length} 个提示词</span>
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Prompt */}
        {currentStep === 2 && selectedStage && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-sm text-text-muted mb-4">
              <span>已选择阶段:</span>
              <span className="px-2 py-1 bg-accent-primary/10 text-accent-primary rounded">
                {selectedStage.name}
              </span>
              <button
                onClick={handleBack}
                className="text-accent-primary hover:underline ml-2"
              >
                重新选择
              </button>
            </div>
            <h2 className="text-xl font-display font-bold text-text-primary">
              选择提示词
            </h2>
            <div className="grid grid-cols-1 gap-3">
              {getPromptsByStage(selectedStage.id).map((prompt, index) => (
                <motion.button
                  key={prompt.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => handlePromptSelect(prompt)}
                  className="glass-card p-5 text-left hover:border-accent-primary/50 transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-2 py-0.5 bg-card border border-border text-xs text-text-muted rounded">
                          {prompt.id}
                        </span>
                        <h3 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                          {prompt.name}
                        </h3>
                      </div>
                      <p className="text-sm text-text-secondary">{prompt.purpose}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors" />
                  </div>
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Step 3: Fill Variables */}
        {currentStep === 3 && selectedPrompt && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2 text-sm text-text-muted">
              <span>已选择:</span>
              <span className="px-2 py-1 bg-accent-primary/10 text-accent-primary rounded">
                {selectedStage?.name}
              </span>
              <ChevronRight className="w-4 h-4" />
              <span className="px-2 py-1 bg-accent-secondary/10 text-accent-secondary rounded">
                {selectedPrompt.name}
              </span>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-display font-bold text-text-primary mb-2">
                填写模板变量
              </h2>
              <p className="text-text-secondary mb-6">
                请将模板中的变量替换为你的实际内容
              </p>

              {variables.length > 0 ? (
                <div className="space-y-4">
                  {variables.map((variable, index) => (
                    <motion.div
                      key={variable}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <label className="block text-sm font-medium text-text-primary mb-2">
                        {variable}
                      </label>
                      <textarea
                        value={formData[variable] || ''}
                        onChange={(e) => handleInputChange(variable, e.target.value)}
                        placeholder={`请输入${variable}...`}
                        rows={3}
                        className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 resize-none"
                      />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="p-4 bg-accent-success/10 border border-accent-success/20 rounded-lg">
                  <p className="text-accent-success text-sm">
                    此提示词模板无需填写变量，可直接生成
                  </p>
                </div>
              )}

              <div className="flex gap-3 mt-6">
                <button onClick={handleBack} className="btn-secondary flex items-center gap-2">
                  <ArrowLeft className="w-4 h-4" />
                  上一步
                </button>
                <button onClick={handleNext} className="btn-primary flex items-center gap-2 flex-1 justify-center">
                  <Sparkles className="w-4 h-4" />
                  生成指令
                </button>
              </div>
            </div>

            {/* Preview */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-medium text-text-muted mb-3">模板预览</h3>
              <pre className="code-block whitespace-pre-wrap text-sm text-text-secondary">
                {selectedPrompt.userTemplate}
              </pre>
            </div>
          </motion.div>
        )}

        {/* Step 4: Generated Result */}
        {currentStep === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-accent-success/10 flex items-center justify-center">
                    <Terminal className="w-5 h-5 text-accent-success" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-text-primary">
                      生成的完整指令
                    </h2>
                    <p className="text-sm text-text-secondary">
                      复制以下内容到 DeepSeek 使用
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopy}
                    className="btn-primary flex items-center gap-2"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        已复制
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        复制全部
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="relative">
                <pre className="code-block whitespace-pre-wrap text-sm text-text-secondary max-h-[500px] overflow-y-auto scrollbar-thin">
                  {generatedResult}
                </pre>
              </div>
            </div>

            {/* Usage Instructions */}
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4">使用说明</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-accent-primary/10 flex items-center justify-center text-xs text-accent-primary font-bold">
                      1
                    </div>
                    <h4 className="font-medium text-text-primary">复制指令</h4>
                  </div>
                  <p className="text-sm text-text-secondary">
                    点击"复制全部"按钮，将完整的SYSTEM和USER指令复制到剪贴板
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-accent-primary/10 flex items-center justify-center text-xs text-accent-primary font-bold">
                      2
                    </div>
                    <h4 className="font-medium text-text-primary">粘贴到DeepSeek</h4>
                  </div>
                  <p className="text-sm text-text-secondary">
                    打开 DeepSeek 官网，将SYSTEM部分作为系统提示，USER部分作为用户输入
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-accent-primary/10 flex items-center justify-center text-xs text-accent-primary font-bold">
                      3
                    </div>
                    <h4 className="font-medium text-text-primary">获取结果</h4>
                  </div>
                  <p className="text-sm text-text-secondary">
                    发送指令后，AI将根据你的输入生成相应的内容
                  </p>
                </div>
                <div className="p-4 bg-background rounded-lg border border-border">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded bg-accent-primary/10 flex items-center justify-center text-xs text-accent-primary font-bold">
                      4
                    </div>
                    <h4 className="font-medium text-text-primary">迭代优化</h4>
                  </div>
                  <p className="text-sm text-text-secondary">
                    根据输出结果，可以继续对话优化，或重新生成调整变量
                  </p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button onClick={handleBack} className="btn-secondary flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                修改变量
              </button>
              <button onClick={handleReset} className="btn-secondary flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                重新开始
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
