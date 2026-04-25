import { Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { View, Text } from 'react-native'
import useTheme from '@/hooks/useTheme'

const TabsLayout = () => {
  const { colors } = useTheme()
  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.textMuted,
      tabBarStyle: {
        borderTopWidth: 1,
        backgroundColor: colors.surface,
        borderTopColor: colors.border,
        height: 90,
        paddingBottom: 10,
        paddingTop: 10,

      },
      tabBarLabelStyle: {
        fontSize: 12,
        fontWeight: "600",
      },
      headerShown: false
    }} >
      <Tabs.Screen
        name='index'
        options={{
          title: "NNN",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='flash-outline' color={color} size={size} />
          )
        }}
      >

      </Tabs.Screen>

      <Tabs.Screen
        name='settings'
        options={{
          title: "settings",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name='settings-outline' color={color} size={size} />

          )
        }}
      >

      </Tabs.Screen>
    </Tabs>
  )
}

export default TabsLayout
