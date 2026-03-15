import React, { useState, useCallback } from 'react'
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Modal,
  TextInput,
  ActivityIndicator,
  Alert,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useFocusEffect } from '@react-navigation/native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { ToolSchema } from '../types/schema'
import { getAllTools, saveToolSchema, deleteTool } from '../runtime/data/storage'
import { generateToolSchema, getTemplates } from '../ai/mockGenerator'
import { RootStackParamList } from '../types/navigation'

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Home'>
}

export default function HomeScreen({ navigation }: Props) {
  const [tools, setTools] = useState<ToolSchema[]>([])
  const [showCreate, setShowCreate] = useState(false)
  const [prompt, setPrompt] = useState('')
  const [loading, setLoading] = useState(false)

  const loadTools = useCallback(async () => {
    const data = await getAllTools()
    setTools(data)
  }, [])

  useFocusEffect(
    useCallback(() => {
      loadTools()
    }, [loadTools])
  )

  const handleCreate = async () => {
    if (!prompt.trim()) return
    setLoading(true)
    try {
      const schema = await generateToolSchema(prompt)
      await saveToolSchema(schema)
      setShowCreate(false)
      setPrompt('')
      await loadTools()
      navigation.navigate('Tool', { schema })
    } catch {
      Alert.alert('出错了', '生成工具失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  const handleAddTemplate = async (template: ToolSchema) => {
    await saveToolSchema(template)
    await loadTools()
    navigation.navigate('Tool', { schema: template })
  }

  const handleDelete = (tool: ToolSchema) => {
    Alert.alert('删除工具', `确定删除「${tool.name}」吗？所有数据将被清除。`, [
      { text: '取消', style: 'cancel' },
      {
        text: '删除',
        style: 'destructive',
        onPress: async () => {
          await deleteTool(tool.id)
          await loadTools()
        },
      },
    ])
  }

  const templates = getTemplates().filter(t => !tools.find(u => u.id === t.id))

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>我的工具</Text>
        <TouchableOpacity style={styles.addBtn} onPress={() => setShowCreate(true)}>
          <Text style={styles.addBtnText}>+ 创建</Text>
        </TouchableOpacity>
      </View>

      {tools.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>🛠️</Text>
          <Text style={styles.emptyTitle}>还没有工具</Text>
          <Text style={styles.emptySubtitle}>从下方模板开始，或者描述你的需求</Text>
        </View>
      ) : (
        <FlatList
          data={tools}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.toolCard}
              onPress={() => navigation.navigate('Tool', { schema: item })}
              onLongPress={() => handleDelete(item)}
              activeOpacity={0.7}
            >
              <Text style={styles.toolIcon}>{item.icon}</Text>
              <View style={styles.toolInfo}>
                <Text style={styles.toolName}>{item.name}</Text>
                <Text style={styles.toolDesc}>{item.description}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </TouchableOpacity>
          )}
        />
      )}

      {templates.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>快速添加</Text>
          <View style={styles.templateRow}>
            {templates.map(t => (
              <TouchableOpacity
                key={t.id}
                style={styles.templateChip}
                onPress={() => handleAddTemplate(t)}
              >
                <Text style={styles.templateChipText}>{t.icon} {t.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      <Modal visible={showCreate} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={styles.modal}>
          <View style={styles.modalHeader}>
            <TouchableOpacity onPress={() => { setShowCreate(false); setPrompt('') }}>
              <Text style={styles.cancelText}>取消</Text>
            </TouchableOpacity>
            <Text style={styles.modalTitle}>创建工具</Text>
            <View style={{ width: 40 }} />
          </View>

          <View style={styles.modalBody}>
            <Text style={styles.modalLabel}>描述你想要的工具</Text>
            <TextInput
              style={styles.promptInput}
              value={prompt}
              onChangeText={setPrompt}
              placeholder="例如：帮我做一个每天记录体重的工具"
              multiline
              autoFocus
              placeholderTextColor="#BBB"
            />
            <TouchableOpacity
              style={[styles.generateBtn, !prompt.trim() && styles.generateBtnDisabled]}
              onPress={handleCreate}
              disabled={!prompt.trim() || loading}
            >
              {loading ? (
                <ActivityIndicator color="#fff" />
              ) : (
                <Text style={styles.generateBtnText}>✨ 生成工具</Text>
              )}
            </TouchableOpacity>
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  title: { fontSize: 28, fontWeight: '700', color: '#1A1A1A' },
  addBtn: {
    backgroundColor: '#2563EB',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  list: { paddingHorizontal: 20 },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  toolIcon: { fontSize: 28, marginRight: 14 },
  toolInfo: { flex: 1 },
  toolName: { fontSize: 16, fontWeight: '600', color: '#1A1A1A' },
  toolDesc: { fontSize: 13, color: '#888', marginTop: 2 },
  chevron: { fontSize: 20, color: '#CCC' },
  emptyState: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyIcon: { fontSize: 48, marginBottom: 12 },
  emptyTitle: { fontSize: 18, fontWeight: '600', color: '#333' },
  emptySubtitle: { fontSize: 14, color: '#999', marginTop: 6 },
  section: { padding: 20, paddingTop: 8 },
  sectionTitle: { fontSize: 13, color: '#999', fontWeight: '500', marginBottom: 10 },
  templateRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  templateChip: {
    backgroundColor: '#fff',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  templateChipText: { fontSize: 14, color: '#374151' },
  modal: { flex: 1, backgroundColor: '#fff' },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  cancelText: { fontSize: 16, color: '#2563EB' },
  modalTitle: { fontSize: 17, fontWeight: '600' },
  modalBody: { padding: 24 },
  modalLabel: { fontSize: 15, color: '#333', marginBottom: 12, fontWeight: '500' },
  promptInput: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
    textAlignVertical: 'top',
    backgroundColor: '#FAFAFA',
    color: '#1A1A1A',
    marginBottom: 24,
  },
  generateBtn: {
    backgroundColor: '#2563EB',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  generateBtnDisabled: { backgroundColor: '#A0B4E8' },
  generateBtnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
})
