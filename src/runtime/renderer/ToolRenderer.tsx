import React, { useState, useEffect, useCallback } from 'react'
import { View, ScrollView, StyleSheet, Alert } from 'react-native'
import { ToolSchema, AnyComponent } from '../../types/schema'
import { saveEntry, getEntries, deleteEntry, DataEntry } from '../data/storage'
import ToolInput from './components/ToolInput'
import ToolButton from './components/ToolButton'
import ToolList from './components/ToolList'
import ToolChart from './components/ToolChart'

interface Props {
  schema: ToolSchema
}

export default function ToolRenderer({ schema }: Props) {
  const [formValues, setFormValues] = useState<Record<string, string>>({})
  const [entries, setEntries] = useState<DataEntry[]>([])

  const loadEntries = useCallback(async () => {
    const data = await getEntries(schema.id)
    setEntries(data)
  }, [schema.id])

  useEffect(() => {
    loadEntries()
  }, [loadEntries])

  const handleChange = (key: string, value: string) => {
    setFormValues(prev => ({ ...prev, [key]: value }))
  }

  const handleAction = async (action: string) => {
    if (action === 'saveEntry') {
      const fields: Record<string, unknown> = {}
      schema.data.forEach(field => {
        const raw = formValues[field.key] ?? ''
        fields[field.key] = field.type === 'number' ? parseFloat(raw) || 0 : raw
      })

      const hasValue = Object.values(fields).some(v => v !== '' && v !== 0)
      if (!hasValue) {
        Alert.alert('提示', '请先填写内容')
        return
      }

      await saveEntry(schema.id, fields)
      setFormValues({})
      await loadEntries()
    } else if (action === 'clearInputs') {
      setFormValues({})
    }
  }

  const handleDelete = async (entryId: string) => {
    Alert.alert('删除', '确定要删除这条记录吗？', [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: async () => {
          await deleteEntry(schema.id, entryId)
          await loadEntries()
        },
      },
    ])
  }

  const renderComponent = (component: AnyComponent) => {
    switch (component.type) {
      case 'input':
        return (
          <ToolInput
            key={component.id}
            component={component}
            value={formValues[component.dataKey] ?? ''}
            onChange={handleChange}
          />
        )
      case 'button':
        return (
          <ToolButton
            key={component.id}
            component={component}
            onPress={handleAction}
          />
        )
      case 'list': {
        const listEntries = entries.filter(e =>
          component.dataKey === 'all' || e.fields[component.dataKey] !== undefined
        )
        return (
          <ToolList
            key={component.id}
            component={component}
            entries={listEntries}
            onDelete={handleDelete}
          />
        )
      }
      case 'chart':
        return (
          <ToolChart
            key={component.id}
            component={component}
            entries={entries}
          />
        )
      default:
        return null
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {schema.components.map(renderComponent)}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  content: { padding: 24, paddingBottom: 48 },
})
