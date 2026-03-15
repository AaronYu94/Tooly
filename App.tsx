import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { StatusBar } from 'expo-status-bar'
import { RootStackParamList } from './src/types/navigation'
import HomeScreen from './src/screens/HomeScreen'
import ToolScreen from './src/screens/ToolScreen'

const Stack = createNativeStackNavigator<RootStackParamList>()

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="dark" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#F8F9FA' },
          headerShadowVisible: false,
          headerTintColor: '#2563EB',
          headerTitleStyle: { fontWeight: '600', color: '#1A1A1A' },
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Tool"
          component={ToolScreen}
          options={({ route }) => ({
            title: `${route.params.schema.icon} ${route.params.schema.name}`,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  )
}
