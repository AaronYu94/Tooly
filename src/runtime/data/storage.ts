import AsyncStorage from '@react-native-async-storage/async-storage'
import { ToolSchema } from '../../types/schema'

// ─── Tool Registry ────────────────────────────────────────────────────────────

const TOOLS_KEY = '@tooly:tools'

export async function saveToolSchema(schema: ToolSchema): Promise<void> {
  const existing = await getAllTools()
  const updated = existing.filter(t => t.id !== schema.id)
  updated.push(schema)
  await AsyncStorage.setItem(TOOLS_KEY, JSON.stringify(updated))
}

export async function getAllTools(): Promise<ToolSchema[]> {
  const raw = await AsyncStorage.getItem(TOOLS_KEY)
  return raw ? JSON.parse(raw) : []
}

export async function deleteTool(toolId: string): Promise<void> {
  const existing = await getAllTools()
  const updated = existing.filter(t => t.id !== toolId)
  await AsyncStorage.setItem(TOOLS_KEY, JSON.stringify(updated))
  await AsyncStorage.removeItem(toolDataKey(toolId))
}

// ─── Tool Data (per-tool namespaced entries) ──────────────────────────────────

const toolDataKey = (toolId: string) => `@tooly:data:${toolId}`

export interface DataEntry {
  id: string
  toolId: string
  fields: Record<string, unknown>
  createdAt: string
}

export async function saveEntry(
  toolId: string,
  fields: Record<string, unknown>
): Promise<DataEntry> {
  const entry: DataEntry = {
    id: Date.now().toString(),
    toolId,
    fields,
    createdAt: new Date().toISOString(),
  }
  const existing = await getEntries(toolId)
  existing.push(entry)
  await AsyncStorage.setItem(toolDataKey(toolId), JSON.stringify(existing))
  return entry
}

export async function getEntries(toolId: string): Promise<DataEntry[]> {
  const raw = await AsyncStorage.getItem(toolDataKey(toolId))
  return raw ? JSON.parse(raw) : []
}

export async function deleteEntry(toolId: string, entryId: string): Promise<void> {
  const existing = await getEntries(toolId)
  const updated = existing.filter(e => e.id !== entryId)
  await AsyncStorage.setItem(toolDataKey(toolId), JSON.stringify(updated))
}

export async function getEntriesToday(toolId: string): Promise<DataEntry[]> {
  const all = await getEntries(toolId)
  const today = new Date().toDateString()
  return all.filter(e => new Date(e.createdAt).toDateString() === today)
}
