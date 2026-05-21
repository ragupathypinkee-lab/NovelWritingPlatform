import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, X, ChevronDown, ChevronUp, AlertCircle } from 'lucide-react';

// 导入所有标签数据
import genresData from '../../data/tags/genres.json';
import elementsData from '../../data/tags/elements.json';
import emotionsData from '../../data/tags/emotions.json';
import stylesData from '../../data/tags/styles.json';
import perspectivesData from '../../data/tags/perspectives.json';
import platformsData from '../../data/tags/platforms.json';
import characterTypesData from '../../data/tags/characterTypes.json';

interface TagCategory {
  id: string;
  name: string;
  tags: string[];
}

interface TagData {
  categories?: TagCategory[];
  tags?: string[];
}

interface TagSelectorProps {
  label: string;
  dataSource: string;
  value: string[];
  onChange: (values: string[]) => void;
  maxSelect?: number;
  isSingle?: boolean;
  allowCustom?: boolean;
  placeholder?: string;
}

const tagDataMap: Record<string, TagData> = {
  genres: genresData,
  elements: elementsData,
  emotions: emotionsData,
  styles: stylesData,
  perspectives: perspectivesData,
  platforms: platformsData,
  characterTypes: characterTypesData,
};

export function TagSelector({
  label,
  dataSource,
  value = [],
  onChange,
  maxSelect,
  isSingle = false,
  allowCustom = true,
  placeholder = '搜索或选择标签...'
}: TagSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [customTag, setCustomTag] = useState('');
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());
  const [showMaxAlert, setShowMaxAlert] = useState(false);

  // 加载标签数据
  const tagData: TagData = tagDataMap[dataSource] || { tags: [] };

  // 过滤标签
  const filteredCategories = useMemo(() => {
    if (!tagData.categories) return null;
    
    if (!searchQuery) return tagData.categories;
    
    return tagData.categories.map(cat => ({
      ...cat,
      tags: cat.tags.filter(tag => 
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
    })).filter(cat => cat.tags.length > 0);
  }, [tagData.categories, searchQuery]);

  const filteredTags = useMemo(() => {
    if (tagData.categories) return null;
    if (!searchQuery) return tagData.tags;
    return tagData.tags?.filter(tag => 
      tag.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [tagData, searchQuery]);

  // 切换分类展开
  const toggleCategory = (categoryId: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev);
      if (newSet.has(categoryId)) {
        newSet.delete(categoryId);
      } else {
        newSet.add(categoryId);
      }
      return newSet;
    });
  };

  // 选择/取消标签
  const toggleTag = (tag: string) => {
    if (value.includes(tag)) {
      // 点击已选标签：取消选择
      onChange(value.filter(v => v !== tag));
    } else {
      // 点击未选标签：添加选择
      if (isSingle) {
        // 单选模式：直接替换
        onChange([tag]);
      } else if (maxSelect && value.length >= maxSelect) {
        // 多选达到上限：显示提示
        setShowMaxAlert(true);
        setTimeout(() => setShowMaxAlert(false), 2000);
        return;
      } else {
        // 正常添加
        onChange([...value, tag]);
      }
    }
  };

  // 添加自定义标签
  const addCustomTag = () => {
    if (!customTag.trim()) return;
    const trimmedTag = customTag.trim();
    
    if (value.includes(trimmedTag)) {
      setCustomTag('');
      return;
    }
    
    if (isSingle) {
      // 单选模式：直接替换
      onChange([trimmedTag]);
    } else if (maxSelect && value.length >= maxSelect) {
      // 多选达到上限：显示提示
      setShowMaxAlert(true);
      setTimeout(() => setShowMaxAlert(false), 2000);
      return;
    } else {
      onChange([...value, trimmedTag]);
    }
    setCustomTag('');
  };

  // 移除已选标签
  const removeTag = (tag: string) => {
    onChange(value.filter(v => v !== tag));
  };

  return (
    <div className="space-y-3">
      {/* 标签头部 */}
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-text-primary">
          {label}
          {maxSelect && (
            <span className="ml-2 text-xs text-text-muted">
              ({value.length}/{maxSelect})
            </span>
          )}
        </label>
        
        {/* 最大选择提示 */}
        <AnimatePresence>
          {showMaxAlert && (
            <motion.div
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex items-center gap-1 text-xs text-accent-error"
            >
              <AlertCircle className="w-3 h-3" />
              最多选择 {maxSelect} 个
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 已选标签展示 */}
      {value.length > 0 && (
        <motion.div 
          layout
          className="flex flex-wrap gap-2 p-3 bg-background border border-border rounded-lg"
        >
          <AnimatePresence mode="popLayout">
            {value.map((tag) => (
              <motion.span
                key={tag}
                layout
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="inline-flex items-center gap-1 px-3 py-1 bg-accent-primary text-white text-sm rounded-full"
              >
                {tag}
                <button
                  onClick={() => removeTag(tag)}
                  className="p-0.5 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              </motion.span>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* 搜索框 */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-10 pr-4 py-2.5 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50"
        />
      </div>

      {/* 标签选择区域 */}
      <div className="max-h-[300px] overflow-y-auto scrollbar-thin space-y-2">
        {/* 分类标签 */}
        {filteredCategories?.map((category) => (
          <div key={category.id} className="border border-border rounded-lg overflow-hidden">
            <button
              onClick={() => toggleCategory(category.id)}
              className="w-full flex items-center justify-between px-4 py-2.5 bg-card hover:bg-card/80 transition-colors"
            >
              <span className="text-sm font-medium text-text-primary">{category.name}</span>
              {expandedCategories.has(category.id) ? (
                <ChevronUp className="w-4 h-4 text-text-muted" />
              ) : (
                <ChevronDown className="w-4 h-4 text-text-muted" />
              )}
            </button>
            
            <AnimatePresence>
              {expandedCategories.has(category.id) && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  exit={{ height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-3 flex flex-wrap gap-2 bg-background">
                    {category.tags.map((tag) => {
                      const isSelected = value.includes(tag);
                      return (
                        <button
                          key={tag}
                          onClick={() => toggleTag(tag)}
                          className={`px-3 py-1.5 text-sm rounded-full transition-all duration-200 ${
                            isSelected
                              ? 'bg-accent-primary text-white'
                              : 'bg-card border border-border text-text-secondary hover:border-accent-primary/50 hover:text-text-primary'
                          }`}
                        >
                          {tag}
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* 平铺标签 */}
        {filteredTags && (
          <div className="p-3 flex flex-wrap gap-2 bg-card border border-border rounded-lg">
            {filteredTags.map((tag) => {
              const isSelected = value.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-all duration-200 ${
                    isSelected
                      ? 'bg-accent-primary text-white'
                      : 'bg-background border border-border text-text-secondary hover:border-accent-primary/50 hover:text-text-primary'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        )}

        {/* 无结果提示 */}
        {searchQuery && 
          ((filteredCategories && filteredCategories.length === 0) ||
           (filteredTags && filteredTags.length === 0)) && (
          <div className="text-center py-4 text-text-muted text-sm">
            未找到匹配的标签
          </div>
        )}
      </div>

      {/* 自定义标签 */}
      {allowCustom && (
        <div className="flex gap-2">
          <input
            type="text"
            value={customTag}
            onChange={(e) => setCustomTag(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addCustomTag()}
            placeholder="添加自定义标签..."
            className="flex-1 px-3 py-2 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 text-sm"
          />
          <button
            onClick={addCustomTag}
            disabled={!customTag.trim()}
            className="px-3 py-2 bg-accent-primary text-white rounded-lg hover:bg-accent-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
