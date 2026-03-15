// ─── Component Types ─────────────────────────────────────────────────────────

export type ComponentType =
  | 'input'
  | 'button'
  | 'list'
  | 'chart'
  | 'calendar'
  | 'toggle'
  | 'text'

export interface BaseComponent {
  id: string
  type: ComponentType
  label?: string
}

export interface InputComponent extends BaseComponent {
  type: 'input'
  inputType: 'number' | 'text' | 'date'
  placeholder?: string
  dataKey: string // which data field this binds to
}

export interface ButtonComponent extends BaseComponent {
  type: 'button'
  action: ActionType
  style?: 'primary' | 'secondary' | 'danger'
}

export interface ListComponent extends BaseComponent {
  type: 'list'
  dataKey: string
  displayFields: string[]
  emptyText?: string
}

export interface ChartComponent extends BaseComponent {
  type: 'chart'
  chartType: 'line' | 'bar'
  dataKey: string
  xField: string
  yField: string
}

export interface ToggleComponent extends BaseComponent {
  type: 'toggle'
  dataKey: string
}

export interface TextComponent extends BaseComponent {
  type: 'text'
  content: string
}

export type AnyComponent =
  | InputComponent
  | ButtonComponent
  | ListComponent
  | ChartComponent
  | ToggleComponent
  | TextComponent

// ─── Action Types ─────────────────────────────────────────────────────────────

export type ActionType = 'saveEntry' | 'clearInputs' | 'deleteEntry'

// ─── Workflow / Logic ─────────────────────────────────────────────────────────

export interface WorkflowTrigger {
  type: 'daily'
  time: string // "HH:MM"
}

export interface WorkflowAction {
  type: 'notify'
  message: string
}

export interface WorkflowCondition {
  type: 'noEntryToday'
  dataKey: string
}

export interface Workflow {
  trigger: WorkflowTrigger
  condition?: WorkflowCondition
  action: WorkflowAction
}

// ─── Data Schema ──────────────────────────────────────────────────────────────

export interface DataField {
  key: string
  type: 'number' | 'string' | 'boolean' | 'date'
  required?: boolean
}

// ─── Tool Schema ──────────────────────────────────────────────────────────────

export interface ToolSchema {
  id: string
  name: string
  description: string
  icon: string // emoji
  category: 'record' | 'reminder' | 'stats'
  data: DataField[]
  components: AnyComponent[]
  workflows?: Workflow[]
  createdAt: string
}
