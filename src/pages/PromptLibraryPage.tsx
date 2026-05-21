import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Search,
  MessageSquare,
  ChevronRight,
  Sparkles,
  X
} from 'lucide-react';
import { stages, allPrompts } from '../data/workflowData';

export function PromptLibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStage, setSelectedStage] = useState<number | null>(null);

  // Filter prompts based on search query and selected stage
  const filteredStages = useMemo(() => {
    let result = stages;

    if (selectedStage) {
      result = result.filter(stage => stage.id === selectedStage);
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.map(stage => ({
        ...stage,
        prompts: stage.prompts.filter(
          prompt =>
            prompt.name.toLowerCase().includes(query) ||
            prompt.purpose.toLowerCase().includes(query) ||
            prompt.id.includes(query)
        )
      })).filter(stage => stage.prompts.length > 0);
    }

    return result;
  }, [searchQuery, selectedStage]);

  const totalPrompts = filteredStages.reduce(
    (sum, stage) => sum + stage.prompts.length,
    0
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: 'easeOut' as const }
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
      <motion.div variants={itemVariants} className="text-center py-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-accent-secondary/10 border border-accent-secondary/20 rounded-full mb-6"
        >
          <Sparkles className="w-4 h-4 text-accent-secondary" />
          <span className="text-sm text-accent-secondary font-medium">
            共 {allPrompts.length} 个提示词
          </span>
        </motion.div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl font-display font-bold mb-4"
        >
          <span className="gradient-text">提示词库</span>
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-text-secondary max-w-2xl mx-auto"
        >
          42个精心设计的专项提示词，覆盖小说创作全流程，助你高效完成创作
        </motion.p>
      </motion.div>

      {/* Search and Filter */}
      <motion.div variants={itemVariants} className="space-y-4">
        {/* Search Bar */}
        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="搜索提示词名称或用途..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-12 py-4 bg-card border border-border rounded-xl text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 focus:ring-2 focus:ring-accent-primary/10 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Stage Filter */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setSelectedStage(null)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
              selectedStage === null
                ? 'bg-accent-primary text-white'
                : 'bg-card border border-border text-text-secondary hover:border-accent-primary/50'
            }`}
          >
            全部阶段
          </button>
          {stages.map((stage) => (
            <button
              key={stage.id}
              onClick={() => setSelectedStage(stage.id)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 ${
                selectedStage === stage.id
                  ? 'bg-accent-primary text-white'
                  : 'bg-card border border-border text-text-secondary hover:border-accent-primary/50'
              }`}
            >
              阶段 {stage.id}
            </button>
          ))}
        </div>

        {/* Results Count */}
        <div className="text-center text-text-muted text-sm">
          显示 {totalPrompts} 个提示词
        </div>
      </motion.div>

      {/* Prompts by Stage */}
      <AnimatePresence mode="wait">
        {filteredStages.length > 0 ? (
          <motion.div
            key={`${selectedStage}-${searchQuery}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {filteredStages.map((stage) => (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
              >
                {/* Stage Header */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl font-display font-bold text-accent-primary">
                      {String(stage.id).padStart(2, '0')}
                    </span>
                    <h2 className="text-xl font-display font-bold text-text-primary">
                      {stage.name}
                    </h2>
                  </div>
                  <div className="flex-1 h-px bg-border" />
                  <span className="text-sm text-text-muted">
                    {stage.prompts.length} 个提示词
                  </span>
                </div>

                {/* Prompts Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {stage.prompts.map((prompt, index) => (
                    <motion.div
                      key={prompt.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05, duration: 0.4 }}
                    >
                      <Link
                        to={`/prompt/${prompt.id}`}
                        className="glass-card p-5 h-full flex flex-col group hover:border-accent-primary/50 transition-all duration-300 hover-lift"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <span className="text-lg font-display font-bold text-text-muted group-hover:text-accent-primary transition-colors">
                            {prompt.id}
                          </span>
                          <MessageSquare className="w-4 h-4 text-text-muted group-hover:text-accent-primary transition-colors" />
                        </div>
                        <h3 className="font-semibold text-text-primary group-hover:text-accent-primary transition-colors mb-2">
                          {prompt.name}
                        </h3>
                        <p className="text-text-secondary text-sm flex-1">
                          {prompt.purpose}
                        </p>
                        <div className="flex items-center gap-1 mt-4 text-accent-primary text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>查看详情</span>
                          <ChevronRight className="w-4 h-4" />
                        </div>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="text-center py-16"
          >
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-card border border-border flex items-center justify-center">
              <Search className="w-8 h-8 text-text-muted" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              未找到匹配的提示词
            </h3>
            <p className="text-text-secondary">
              尝试使用其他关键词或清除筛选条件
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedStage(null);
              }}
              className="btn-primary mt-6"
            >
              清除筛选
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Stats Footer */}
      <motion.div
        variants={itemVariants}
        className="glass-card p-6 mt-8"
      >
        <div className="grid grid-cols-3 gap-6 text-center">
          <div>
            <div className="text-3xl font-display font-bold text-accent-primary mb-1">
              {stages.length}
            </div>
            <div className="text-text-secondary text-sm">创作阶段</div>
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-accent-secondary mb-1">
              {allPrompts.length}
            </div>
            <div className="text-text-secondary text-sm">专项提示词</div>
          </div>
          <div>
            <div className="text-3xl font-display font-bold text-accent-success mb-1">
              100%
            </div>
            <div className="text-text-secondary text-sm">流程覆盖</div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
