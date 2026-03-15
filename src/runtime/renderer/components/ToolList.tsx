import React from 'react'
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native'
import { ListComponent } from '../../../types/schema'
import { DataEntry } from '../../data/storage'

interface Props {
  component: ListComponent
  entries: DataEntry[]
  onDelete?: (entryId: string) => void
}

export default function ToolList({ component, entries, onDelete }: Props) {
  if (entries.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>{component.emptyText ?? '暂无记录'}</Text>
      </View>
    )
  }

  return (
    <FlatList
      data={[...entries].reverse()}
      keyExtractor={item => item.id}
      scrollEnabled={false}
      renderItem={({ item }) => (
        <View style={styles.row}>
          <View style={styles.rowContent}>
            {component.displayFields.map(field => (
              <Text key={field} style={styles.fieldText}>
                {String(item.fields[field] ?? '')}
              </Text>
            ))}
            <Text style={styles.date}>
              {new Date(item.createdAt).toLocaleString('zh-CN', {
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              })}
            </Text>
          </View>
          {onDelete && (
            <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
              <Text style={styles.deleteText}>删除</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    />
  )
}

const styles = StyleSheet.create({
  empty: { paddingVertical: 32, alignItems: 'center' },
  emptyText: { color: '#999', fontSize: 14 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  rowContent: { flex: 1 },
  fieldText: { fontSize: 16, color: '#1A1A1A', fontWeight: '500' },
  date: { fontSize: 12, color: '#999', marginTop: 2 },
  deleteBtn: { paddingHorizontal: 10, paddingVertical: 4 },
  deleteText: { fontSize: 13, color: '#EF4444' },
})
