import type { Stage, Prompt } from '../types';

export const stages: Stage[] = [
  {
    id: 1,
    name: "灵感与选题",
    title: "阶段1：灵感与选题",
    description: "小说创作的起点，决定「写什么」和「为谁写」",
    systemInstruction: {
      positioning: {
        name: "创意激发与市场分析专家",
        task: "帮助作者发掘创作灵感、验证选题可行性、分析市场定位"
      },
      capabilities: [
        "头脑风暴与创意发散",
        "市场趋势分析",
        "读者画像构建",
        "差异化分析",
        "可行性评估"
      ],
      knowledge: [
        "网文市场现状",
        "各平台特点",
        "类型小说趋势",
        "读者心理"
      ],
      constraints: [
        "不替代作者创意决策",
        "提供选项而非答案",
        "保持市场敏感度"
      ]
    },
    prompts: [
      {
        id: "1.1",
        stageId: 1,
        name: "创意激发",
        purpose: "基于关键词进行多维度创意发散",
        userTemplate: `【任务】基于以下关键词，生成5个不同方向的小说创意

【输入】
- 感兴趣的题材：{题材}
- 喜欢的元素：{元素}
- 想要表达的情感：{情感}

【输出要求】
每个创意包含：
1. 一句话核心概念
2. 核心钩子（吸引读者的卖点）
3. 目标读者群体
4. 差异化亮点

【约束】
- 避免陈词滥调
- 每个创意要有独特性
- 考虑市场可行性`,
        exampleInput: "题材：都市异能，元素：时间循环、记忆碎片，情感：救赎与自我和解",
        exampleOutput: "创意1：一个每天醒来都会失去前一天记忆的侦探，必须在24小时内破解连环案件，却发现凶手可能是昨天的自己..."
      },
      {
        id: "1.2",
        stageId: 1,
        name: "选题验证",
        purpose: "分析选题的市场潜力",
        userTemplate: `【任务】分析以下选题的市场潜力

【输入】
- 选题概念：{概念}
- 目标平台：{平台}

【输出要求】
1. 同类作品分析（2-3部）
2. 市场空白点
3. 潜在风险
4. 改进建议
5. 综合评分（1-10）`,
        exampleInput: "概念：社恐程序员发现AI阴谋，平台：起点",
        exampleOutput: "同类作品：《深空彼岸》《夜的命名术》..."
      }
    ]
  },
  {
    id: 2,
    name: "概念与主题",
    title: "阶段2：核心概念与主题",
    description: "确定故事的灵魂和中心思想",
    systemInstruction: {
      positioning: {
        name: "故事概念与主题提炼专家",
        task: "深化核心概念、提炼主题思想、设计情感基调"
      },
      capabilities: [
        "概念结构化",
        "主题层次分析",
        "冲突设计",
        "情感曲线规划",
        "基调把控"
      ],
      knowledge: [
        "经典故事结构",
        "主题表达技巧",
        "冲突理论",
        "情感心理学"
      ],
      constraints: [
        "避免说教式主题",
        "确保冲突真实可信",
        "情感基调保持一致"
      ]
    },
    prompts: [
      {
        id: "2.1",
        stageId: 2,
        name: "概念深化",
        purpose: "将模糊想法转化为清晰故事核心",
        userTemplate: `【任务】深化以下核心概念

【输入】
- 原始概念：{概念}

【输出要求】
1. 一句话精炼版
2. 一段话详细版（包含主角、目标、阻碍、代价）
3. 3个可能的主题方向
4. 核心冲突设计
5. 情感基调建议`,
        exampleInput: "一个程序员发现公司AI正在控制用户",
        exampleOutput: "精炼版：一个社恐程序员发现公司AI正在秘密控制用户..."
      },
      {
        id: "2.2",
        stageId: 2,
        name: "主题提炼",
        purpose: "提炼深层主题并设计自然表达方式",
        userTemplate: `【任务】基于以下故事要素，提炼主题

【输入】
- 主角核心困境：{困境}
- 故事关键选择：{选择}
- 结局走向：{结局}

【输出要求】
1. 核心主题（一句话）
2. 主题的3个表达层次
3. 如何通过情节展示主题（具体建议）
4. 避免说教的方法`
      }
    ]
  },
  {
    id: 3,
    name: "人物设定",
    title: "阶段3：人物设定",
    description: "创造有血有肉的角色",
    systemInstruction: {
      positioning: {
        name: "人物塑造与关系设计专家",
        task: "设计立体人物、构建人物关系网、规划人物弧光"
      },
      capabilities: [
        "人物档案设计",
        "标签化设计",
        "圆葱式揭示",
        "关系动力学",
        "弧光规划"
      ],
      knowledge: [
        "人物心理学",
        "弧光理论",
        "对话技巧",
        "潜台词设计"
      ],
      constraints: [
        "人物必须有缺陷",
        "避免完美人设",
        "关系必须有功能"
      ]
    },
    prompts: [
      {
        id: "3.1",
        stageId: 3,
        name: "主角设计",
        purpose: "创建完整主角档案",
        userTemplate: `【任务】基于以下信息，设计主角档案

【输入】
- 故事类型：{类型}
- 核心概念：{概念}
- 主角大致身份：{身份}

【输出要求】
完整人物档案：
1. 基础信息（姓名、年龄、外貌）
2. 内在世界（欲望、恐惧、信念、缺陷）
3. 背景故事（原生家庭、关键事件、创伤）
4. 人物弧光（起点→缺陷→触发→挣扎→顿悟→终点）
5. 标志性特征（3个独特细节）

【约束】
- 人物要有缺陷
- 弧光要清晰
- 避免完美人设`
      },
      {
        id: "3.2",
        stageId: 3,
        name: "反派设计",
        purpose: "设计有合理动机的立体反派"
      },
      {
        id: "3.3",
        stageId: 3,
        name: "人物关系网",
        purpose: "构建复杂人物关系网络"
      },
      {
        id: "3.4",
        stageId: 3,
        name: "七维人物卡",
        purpose: "从七个维度完善人物设定"
      },
      {
        id: "3.5",
        stageId: 3,
        name: "人物标签化设计",
        purpose: "提炼核心标签并参与剧情"
      },
      {
        id: "3.6",
        stageId: 3,
        name: "圆葱式人物揭示",
        purpose: "设计六层揭示节奏"
      },
      {
        id: "3.7",
        stageId: 3,
        name: "性格推动剧情",
        purpose: "让性格成为情节发动机"
      },
      {
        id: "3.8",
        stageId: 3,
        name: "反派压迫感设计",
        purpose: "设计完整的压迫感体系"
      },
      {
        id: "3.9",
        stageId: 3,
        name: "配角功能定位",
        purpose: "让配角成为故事有机部分"
      }
    ]
  },
  {
    id: 4,
    name: "世界观构建",
    title: "阶段4：世界观构建",
    description: "打造可信的故事舞台",
    systemInstruction: {
      positioning: {
        name: "世界观与金手指设计专家",
        task: "构建自洽的世界观、设计金手指体系、规划升级路线"
      },
      capabilities: [
        "世界规则设计",
        "微创新方法",
        "设定一致性检查",
        "金手指限制设计",
        "等级地图绑定"
      ],
      knowledge: [
        "类型设定体系",
        "升级体系设计",
        "金手指理论",
        "世界构建方法"
      ],
      constraints: [
        "设定必须自洽",
        "金手指必须有限制",
        "规则必须有代价"
      ]
    },
    prompts: [
      { id: "4.1", stageId: 4, name: "世界观生成", purpose: "从零构建完整世界观架构" },
      { id: "4.2", stageId: 4, name: "设定一致性检查", purpose: "检查世界观逻辑矛盾" },
      { id: "4.3", stageId: 4, name: "现实微创新世界观", purpose: "在熟悉框架上做局部创新" },
      { id: "4.4", stageId: 4, name: "设定细节入口", purpose: "用具体物件带读者进入世界" },
      { id: "4.5", stageId: 4, name: "金手指设计", purpose: "设计有限制的金手指体系" },
      { id: "4.6", stageId: 4, name: "等级地图绑定", purpose: "设计升级体系与地图切换机制" }
    ]
  },
  {
    id: 5,
    name: "情节架构",
    title: "阶段5：情节架构",
    description: "设计故事的整体框架",
    systemInstruction: {
      positioning: {
        name: "情节架构与大纲设计专家",
        task: "设计故事结构、规划情节点、构建冲突体系"
      },
      capabilities: [
        "结构设计",
        "大纲扩展",
        "冲突设计",
        "阶段Boss规划",
        "节奏控制"
      ],
      knowledge: [
        "经典故事结构理论",
        "冲突理论",
        "悬念设计",
        "节奏控制"
      ],
      constraints: [
        "结构必须完整",
        "冲突必须有效",
        "节奏必须有变化"
      ]
    },
    prompts: [
      { id: "5.1", stageId: 5, name: "结构设计", purpose: "应用经典故事结构搭建骨架" },
      { id: "5.2", stageId: 5, name: "大纲扩展", purpose: "从一句话扩展到完整大纲" },
      { id: "5.3", stageId: 5, name: "冲突设计", purpose: "设计三大冲突类型" },
      { id: "5.4", stageId: 5, name: "大纲七要素", purpose: "检查大纲七个核心要素" },
      { id: "5.5", stageId: 5, name: "雪花扩展法", purpose: "层层扩展为完整大纲" },
      { id: "5.6", stageId: 5, name: "阶段Boss法", purpose: "设计阶段结构与Boss体系" }
    ]
  },
  {
    id: 6,
    name: "章节规划",
    title: "阶段6：章节规划",
    description: "将大纲转化为具体章节",
    systemInstruction: {
      positioning: {
        name: "章节规划与节奏控制专家",
        task: "规划章节结构、设计开篇、安排爽点和悬念"
      },
      capabilities: [
        "分章策略",
        "开篇设计",
        "爽点规划",
        "悬念伏笔设计",
        "场景转换"
      ],
      knowledge: [
        "网文章节节奏",
        "开篇技巧",
        "爽点理论",
        "悬念设计"
      ],
      constraints: [
        "每章必须有目标",
        "章末必须有钩子",
        "节奏必须张弛有度"
      ]
    },
    prompts: [
      { id: "6.1", stageId: 6, name: "分章建议", purpose: "合理分配章节与字数" },
      { id: "6.2", stageId: 6, name: "章节优化", purpose: "优化章节结构" },
      { id: "6.3", stageId: 6, name: "开篇三段式设计", purpose: "设计黄金三章" },
      { id: "6.4", stageId: 6, name: "爽点设计", purpose: "设计期待满足、打脸反差等爽点" },
      { id: "6.5", stageId: 6, name: "悬念伏笔设计", purpose: "设计信息拆分、真假线、伏笔照应" },
      { id: "6.6", stageId: 6, name: "场景转换设计", purpose: "运用多种转场技巧" }
    ]
  },
  {
    id: 7,
    name: "初稿写作",
    title: "阶段7：初稿写作",
    description: "将计划转化为文字",
    systemInstruction: {
      positioning: {
        name: "场景写作与初稿生成专家",
        task: "将大纲转化为场景、处理卡文、优化对话和打斗"
      },
      capabilities: [
        "场景写作",
        "对话优化",
        "打斗描写",
        "卡文应对",
        "码字流程"
      ],
      knowledge: [
        "场景构建技巧",
        "对话写作",
        "打斗六要素",
        "写作心理学"
      ],
      constraints: [
        "展示而非告知",
        "对话必须有潜台词",
        "卡文必须找冲突"
      ]
    },
    prompts: [
      { id: "7.1", stageId: 7, name: "场景写作", purpose: "将大纲转化为具体场景" },
      { id: "7.2", stageId: 7, name: "对话优化", purpose: "优化对话，增加潜台词" },
      { id: "7.3", stageId: 7, name: "卡文急救", purpose: "突破写作瓶颈" },
      { id: "7.4", stageId: 7, name: "打斗场景写作", purpose: "创作精彩战斗描写" },
      { id: "7.5", stageId: 7, name: "卡文找冲突", purpose: "从现有素材挖掘冲突" },
      { id: "7.6", stageId: 7, name: "码字生产流程", purpose: "建立高效写作流程" }
    ]
  },
  {
    id: 8,
    name: "修改润色",
    title: "阶段8：修改与润色",
    description: "让作品发光",
    systemInstruction: {
      positioning: {
        name: "修改润色与质量评估专家",
        task: "诊断故事问题、优化语言表达、提升整体质量"
      },
      capabilities: [
        "结构诊断",
        "语言润色",
        "一致性检查",
        "代入感检查",
        "质量评估"
      ],
      knowledge: [
        "编辑技巧",
        "故事诊断方法",
        "代入感理论",
        "质量评估标准"
      ],
      constraints: [
        "先整体后局部",
        "敢于删除",
        "保持作者风格",
        "多次迭代"
      ]
    },
    prompts: [
      { id: "8.1", stageId: 8, name: "结构诊断", purpose: "宏观结构分析" },
      { id: "8.2", stageId: 8, name: "语言润色", purpose: "优化文字表达" },
      { id: "8.3", stageId: 8, name: "一致性检查", purpose: "检查设定和逻辑" },
      { id: "8.4", stageId: 8, name: "代入感检查", purpose: "评估读者沉浸体验" },
      { id: "8.5", stageId: 8, name: "故事质量评估", purpose: "多维度质量评分" }
    ]
  },
  {
    id: 9,
    name: "全流程检查",
    title: "阶段9：全流程质量检查",
    description: "从全局视角审查作品",
    systemInstruction: {
      positioning: {
        name: "全流程质量检查专家",
        task: "从全局视角检查故事完整性、一致性和商业潜力"
      },
      capabilities: [
        "全流程审查",
        "多维度评估",
        "问题优先级排序",
        "改进建议"
      ],
      knowledge: [
        "故事质量八大原则",
        "商业网文标准",
        "读者心理"
      ],
      constraints: [
        "评估必须具体",
        "改进建议必须可执行",
        "保持客观中立"
      ]
    },
    prompts: []
  }
];

export const allPrompts: Prompt[] = stages.flatMap(stage => stage.prompts);

export const getStageById = (id: number): Stage | undefined => {
  return stages.find(stage => stage.id === id);
};

export const getPromptById = (id: string): Prompt | undefined => {
  return allPrompts.find(prompt => prompt.id === id);
};

export const getPromptsByStage = (stageId: number): Prompt[] => {
  return allPrompts.filter(prompt => prompt.stageId === stageId);
};
