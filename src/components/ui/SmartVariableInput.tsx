import { TagSelector } from './TagSelector';
import { TemplateInput } from './TemplateInput';
import { getVariableConfig, isTagVariable, isTemplateVariable } from '../../data/variableMap';

interface SmartVariableInputProps {
  variable: string;
  value: string | string[];
  onChange: (value: string | string[]) => void;
}

export function SmartVariableInput({ variable, value, onChange }: SmartVariableInputProps) {
  const config = getVariableConfig(variable);

  // 标签选择器
  if (isTagVariable(variable)) {
    const tagValue = Array.isArray(value) 
      ? value 
      : value 
        ? value.split(',').map(s => s.trim()).filter(Boolean)
        : [];
    
    return (
      <TagSelector
        label={variable}
        dataSource={config.dataSource!}
        value={tagValue}
        onChange={(values) => {
          if (config.type === 'tag-single') {
            onChange(values[0] || '');
          } else {
            onChange(values);
          }
        }}
        maxSelect={config.maxSelect}
        isSingle={config.type === 'tag-single'}
        allowCustom={true}
        placeholder={`搜索或选择${variable}...`}
      />
    );
  }

  // 模板输入
  if (isTemplateVariable(variable)) {
    const textValue = typeof value === 'string' ? value : value.join(', ');
    
    return (
      <TemplateInput
        label={variable}
        templateType={config.templateType!}
        value={textValue}
        onChange={onChange}
        placeholder={config.placeholder}
        rows={config.rows}
      />
    );
  }

  // 默认文本输入
  const textValue = typeof value === 'string' ? value : value.join(', ');
  
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-text-primary">
        {variable}
      </label>
      <textarea
        value={textValue}
        onChange={(e) => onChange(e.target.value)}
        placeholder={config.placeholder || `请输入${variable}`}
        rows={config.rows || 3}
        className="w-full px-4 py-3 bg-background border border-border rounded-lg text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary/50 resize-none"
      />
    </div>
  );
}
