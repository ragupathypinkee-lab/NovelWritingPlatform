import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { conceptTemplates, conceptPlaceholder } from '../../data/templates/concept';
import { plotTemplates, plotPlaceholder } from '../../data/templates/plot';
import { characterTemplates, characterPlaceholder } from '../../data/templates/character';

// Template type definition

interface TemplateInputProps {
  label: string;
  templateType: 'concept' | 'plot' | 'character';
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  rows?: number;
}

export function TemplateInput({
  label,
  templateType,
  value,
  onChange,
  placeholder,
  rows = 4
}: TemplateInputProps) {
  const [showTemplates, setShowTemplates] = useState(false);

  // 获取对应类型的模板和占位符
  const getTemplateData = () => {
    switch (templateType) {
      case 'concept':
        return { templates: conceptTemplates, defaultPlaceholder: conceptPlaceholder };
      case 'plot':
        return { templates: plotTemplates, defaultPlaceholder: plotPlaceholder };
      case 'character':
        return { templates: characterTemplates, defaultPlaceholder: characterPlaceholder };
      default:
        return { templates: [], defaultPlaceholder: '' };
    }
  };

  const { templates, defaultPlaceholder } = getTemplateData();
  const finalPlaceholder = placeholder || defaultPlaceholder;

  // 应用模板
  const applyTemplate = (template: string) => {
    onChange(template);
    setShowTemplates(false);
  };

  return (
    <div className="space-y-3">
      {/* 标签 */}
      <label className="block text-sm font-medium text-text-primary">
        {label}
      </label>

      {/* 模板选择器 */}
      {templates.length > 0 && (
        <div className="border border-border rounded-lg overflow-hidden">
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="w-full flex items-center justify-between px-4 py-2.5 bg-card hover:bg-card/80 transition-colors"
          >
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-accent-primary" />
              <span className="text-sm font-medium text-text-primary">使用模板</span>
            </div>
            {showTemplates ? (
              <ChevronUp className="w-4 h-4 text-text-muted" />
            ) : (
              <ChevronDown className="w-4 h-4 text-text-muted" />
            )}
          </button>

          <AnimatePresence>
            {showTemplates && (
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: 'auto' }}
                exit={{ height: 0 }}
                className="overflow-hidden"
              >
                <div className="p-3 space-y-2 bg-background max-h-[200px] overflow-y-auto scrollbar-thin">
                  {templates.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => applyTemplate(item.template)}
                      className="w-full text-left p-3 bg-card border border-border rounded-lg hover:border-accent-primary/50 transition-all duration-200 group"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <Sparkles className="w-3 h-3 text-accent-primary" />
                        <span className="text-sm font-medium text-text-primary group-hover:text-accent-primary transition-colors">
                          {item.name}
                        </span>
                      </div>
                      <p className="text-xs text-text-muted line-clamp-2">
                        {item.template.substring(0, 60)}...
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* 文本输入框 */}
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={finalPlaceholder}
          rows={rows}
          className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 resize-none scrollbar-thin"
        />
        {/* 字数统计 */}
        <div className="absolute bottom-2 right-2 text-xs text-text-muted">
          {value.length} 字
        </div>
      </div>
    </div>
  );
}
