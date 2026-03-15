import React from 'react'
import { StyleSheet, View } from 'react-native'
import { NativeStackNavigationProp } from '@react-navigation/native-stack'
import { RouteProp } from '@react-navigation/native'
import ToolRenderer from '../runtime/renderer/ToolRenderer'
import { RootStackParamList } from '../types/navigation'

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Tool'>
  route: RouteProp<RootStackParamList, 'Tool'>
}

export default function ToolScreen({ route }: Props) {
  const { schema } = route.params
  return (
    <View style={styles.container}>
      <ToolRenderer schema={schema} />
    </View>
  )
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
})
