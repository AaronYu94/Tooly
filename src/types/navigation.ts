import { ToolSchema } from './schema'

export type RootStackParamList = {
  Home: undefined
  Tool: { schema: ToolSchema }
}
