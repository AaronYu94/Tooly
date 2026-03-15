import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { ButtonComponent } from '../../../types/schema'

interface Props {
  component: ButtonComponent
  onPress: (action: ButtonComponent['action']) => void
}

const styleMap = {
  primary: { bg: '#2563EB', text: '#fff' },
  secondary: { bg: '#F3F4F6', text: '#374151' },
  danger: { bg: '#EF4444', text: '#fff' },
}

export default function ToolButton({ component, onPress }: Props) {
  const s = styleMap[component.style ?? 'primary']
  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor: s.bg }]}
      onPress={() => onPress(component.action)}
      activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: s.text }]}>{component.label}</Text>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  button: {
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
    marginBottom: 12,
  },
  text: { fontSize: 16, fontWeight: '600' },
})
