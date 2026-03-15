import { ToolSchema } from '../types/schema'

// ─── Preset Tool Templates ─────────────────────────────────────────────────────

const TEMPLATES: ToolSchema[] = [
  {
    id: 'weight-tracker',
    name: '体重记录',
    description: '每天记录体重，追踪变化趋势',
    icon: '⚖️',
    category: 'record',
    data: [{ key: 'weight', type: 'number', required: true }],
    components: [
      {
        id: 'c1',
        type: 'input',
        inputType: 'number',
        label: '今日体重 (kg)',
        placeholder: '例如 65.5',
        dataKey: 'weight',
      },
      {
        id: 'c2',
        type: 'button',
        label: '保存记录',
        action: 'saveEntry',
        style: 'primary',
      },
      {
        id: 'c3',
        type: 'chart',
        label: '体重趋势',
        chartType: 'line',
        dataKey: 'weight',
        xField: 'createdAt',
        yField: 'weight',
      },
      {
        id: 'c4',
        type: 'list',
        label: '历史记录',
        dataKey: 'all',
        displayFields: ['weight'],
        emptyText: '还没有记录，开始记录吧 💪',
      },
    ],
    workflows: [
      {
        trigger: { type: 'daily', time: '21:00' },
        condition: { type: 'noEntryToday', dataKey: 'weight' },
        action: { type: 'notify', message: '别忘了记录今天的体重！' },
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'expense-tracker',
    name: '开销记录',
    description: '记录每笔支出，掌握消费情况',
    icon: '💰',
    category: 'record',
    data: [
      { key: 'amount', type: 'number', required: true },
      { key: 'note', type: 'string' },
    ],
    components: [
      {
        id: 'c1',
        type: 'input',
        inputType: 'number',
        label: '金额 (元)',
        placeholder: '例如 38.5',
        dataKey: 'amount',
      },
      {
        id: 'c2',
        type: 'input',
        inputType: 'text',
        label: '备注',
        placeholder: '例如 午饭',
        dataKey: 'note',
      },
      {
        id: 'c3',
        type: 'button',
        label: '记录支出',
        action: 'saveEntry',
        style: 'primary',
      },
      {
        id: 'c4',
        type: 'chart',
        label: '支出趋势',
        chartType: 'bar',
        dataKey: 'amount',
        xField: 'createdAt',
        yField: 'amount',
      },
      {
        id: 'c5',
        type: 'list',
        dataKey: 'all',
        displayFields: ['amount', 'note'],
        emptyText: '暂无支出记录',
      },
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'study-timer',
    name: '学习计时',
    description: '记录每次学习时长，养成学习习惯',
    icon: '📚',
    category: 'record',
    data: [
      { key: 'duration', type: 'number', required: true },
      { key: 'subject', type: 'string' },
    ],
    components: [
      {
        id: 'c1',
        type: 'input',
        inputType: 'number',
        label: '学习时长 (分钟)',
        placeholder: '例如 45',
        dataKey: 'duration',
      },
      {
        id: 'c2',
        type: 'input',
        inputType: 'text',
        label: '学习内容',
        placeholder: '例如 数学',
        dataKey: 'subject',
      },
      {
        id: 'c3',
        type: 'button',
        label: '记录学习',
        action: 'saveEntry',
        style: 'primary',
      },
      {
        id: 'c4',
        type: 'chart',
        label: '学习时长趋势',
        chartType: 'bar',
        dataKey: 'duration',
        xField: 'createdAt',
        yField: 'duration',
      },
      {
        id: 'c5',
        type: 'list',
        dataKey: 'all',
        displayFields: ['duration', 'subject'],
        emptyText: '开始记录你的学习吧 📖',
      },
    ],
    workflows: [
      {
        trigger: { type: 'daily', time: '22:00' },
        condition: { type: 'noEntryToday', dataKey: 'duration' },
        action: { type: 'notify', message: '今天还没有学习记录，加油！' },
      },
    ],
    createdAt: new Date().toISOString(),
  },
]

// ─── Keyword Matching ─────────────────────────────────────────────────────────

const KEYWORD_MAP: Array<{ keywords: string[]; templateId: string }> = [
  { keywords: ['体重', '减肥', '健身', 'weight'], templateId: 'weight-tracker' },
  { keywords: ['开销', '记账', '支出', '花费', '消费', 'expense'], templateId: 'expense-tracker' },
  { keywords: ['学习', '读书', '复习', '计时', 'study'], templateId: 'study-timer' },
]

// ─── Mock Generator ───────────────────────────────────────────────────────────

export function getTemplates(): ToolSchema[] {
  return TEMPLATES
}

export async function generateToolSchema(prompt: string): Promise<ToolSchema> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1200))

  const lower = prompt.toLowerCase()

  for (const { keywords, templateId } of KEYWORD_MAP) {
    if (keywords.some(k => lower.includes(k))) {
      const template = TEMPLATES.find(t => t.id === templateId)!
      return {
        ...template,
        id: `${template.id}-${Date.now()}`,
        createdAt: new Date().toISOString(),
      }
    }
  }

  // Fallback: generic record tool
  return {
    id: `custom-${Date.now()}`,
    name: prompt.slice(0, 20),
    description: prompt,
    icon: '🔧',
    category: 'record',
    data: [{ key: 'value', type: 'string', required: true }],
    components: [
      {
        id: 'c1',
        type: 'input',
        inputType: 'text',
        label: '内容',
        placeholder: '请输入',
        dataKey: 'value',
      },
      {
        id: 'c2',
        type: 'button',
        label: '保存',
        action: 'saveEntry',
        style: 'primary',
      },
      {
        id: 'c3',
        type: 'list',
        dataKey: 'all',
        displayFields: ['value'],
        emptyText: '暂无记录',
      },
    ],
    createdAt: new Date().toISOString(),
  }
}
