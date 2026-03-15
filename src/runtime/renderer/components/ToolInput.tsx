import React from 'react'
import { View, Text, TextInput, StyleSheet } from 'react-native'
import { InputComponent } from '../../../types/schema'

interface Props {
  component: InputComponent
  value: string
  onChange: (key: string, value: string) => void
}

export default function ToolInput({ component, value, onChange }: Props) {
  return (
    <View style={styles.container}>
      {component.label && <Text style={styles.label}>{component.label}</Text>}
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={text => onChange(component.dataKey, text)}
        placeholder={component.placeholder}
        keyboardType={component.inputType === 'number' ? 'numeric' : 'default'}
        placeholderTextColor="#999"
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  label: { fontSize: 14, color: '#555', marginBottom: 6, fontWeight: '500' },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
    color: '#1A1A1A',
  },
})
