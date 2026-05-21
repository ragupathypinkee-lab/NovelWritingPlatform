/**
 * 变量映射配置
 * 定义每个变量名对应的输入组件类型和数据源
 */

export type InputType = 'tag-single' | 'tag-multiple' | 'template' | 'text';

export interface VariableConfig {
  /** 输入组件类型 */
  type: InputType;
  /** 数据源文件名（仅 tag 类型需要） */
  dataSource?: string;
  /** 最大选择数量（仅 tag-multiple 类型需要） */
  maxSelect?: number;
  /** 模板类型（仅 template 类型需要） */
  templateType?: 'concept' | 'plot' | 'character';
  /** 占位提示文本 */
  placeholder?: string;
  /** 行数（仅 text/template 类型） */
  rows?: number;
}

/**
 * 变量名到配置的映射
 * 变量名应与模板中的 {变量名} 保持一致
 */
export const variableMap: Record<string, VariableConfig> = {
  // 标签选择 - 单选
  '题材': { type: 'tag-single', dataSource: 'genres' },
  '风格': { type: 'tag-single', dataSource: 'styles' },
  '视角': { type: 'tag-single', dataSource: 'perspectives' },
  '平台': { type: 'tag-single', dataSource: 'platforms' },

  // 标签选择 - 多选
  '元素': { type: 'tag-multiple', dataSource: 'elements', maxSelect: 3 },
  '情感': { type: 'tag-multiple', dataSource: 'emotions', maxSelect: 2 },
  '角色类型': { type: 'tag-multiple', dataSource: 'characterTypes', maxSelect: 3 },

  // 模板输入
  '概念': { type: 'template', templateType: 'concept', rows: 3 },
  '选题概念': { type: 'template', templateType: 'concept', rows: 3 },
  '剧情概要': { type: 'template', templateType: 'plot', rows: 8 },
  '大纲': { type: 'template', templateType: 'plot', rows: 10 },
  '人物设定': { type: 'template', templateType: 'character', rows: 8 },
  '主角人设': { type: 'template', templateType: 'character', rows: 6 },
  '反派设定': { type: 'template', templateType: 'character', rows: 6 },

  // 默认文本输入（有提示）
  '关键词': { type: 'text', placeholder: '输入关键词，多个用顿号分隔', rows: 2 },
  '书名': { type: 'text', placeholder: '输入书名或暂用名', rows: 1 },
  '章节标题': { type: 'text', placeholder: '输入章节标题', rows: 1 },
  '场景描述': { type: 'text', placeholder: '描述场景的时间、地点、氛围', rows: 3 },
  '对话内容': { type: 'text', placeholder: '输入对话内容或对话主题', rows: 4 },
  '问题': { type: 'text', placeholder: '描述你遇到的问题或困惑', rows: 4 },
  '修改要求': { type: 'text', placeholder: '描述你希望如何修改', rows: 3 },
};

/**
 * 获取变量配置
 * @param variable 变量名
 * @returns 变量配置，如果没有则返回默认文本配置
 */
export function getVariableConfig(variable: string): VariableConfig {
  return variableMap[variable] || { type: 'text', placeholder: `请输入${variable}`, rows: 3 };
}

/**
 * 判断变量是否为标签类型
 */
export function isTagVariable(variable: string): boolean {
  const config = variableMap[variable];
  return config?.type === 'tag-single' || config?.type === 'tag-multiple';
}

/**
 * 判断变量是否为模板类型
 */
export function isTemplateVariable(variable: string): boolean {
  return variableMap[variable]?.type === 'template';
}
