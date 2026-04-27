import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, Text } from 'react-native'

const Header = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const todos = useQuery(api.todos.getTodos);
  const completedCount = todos ? todos.filter((todo) => todo.isCompleted).length : 0;
  const todoCount = todos ? todos.length : 0;
  const progressPercentage = todoCount > 0 ? (completedCount / todoCount) * 100 : 0;
  return (
    <View style={homeStyles.header}>
      <View style={homeStyles.titleContainer}>
        <LinearGradient colors={colors.gradients.primary} style={homeStyles.iconContainer}>
          <Ionicons name='flash-outline' size={28} color="#FFFFFF" />
        </LinearGradient>
        <View style={homeStyles.titleTextContainer}>
          <Text style={homeStyles.title}>Today&apos;s Tasks 👀</Text>
          <Text style={homeStyles.subtitle}>
            {completedCount} of {todoCount} completed
          </Text>
        </View>
      </View>
      {todoCount > 0 && (
        <View style={homeStyles.progressContainer}>
          <View style={homeStyles.progressBarContainer}>
            <View style={homeStyles.progressBar}>
              <LinearGradient
                colors={colors.gradients.success}
                style={[homeStyles.progressFill, { width: `${progressPercentage}%` }]}
              />
            </View>
            <Text style={homeStyles.progressText}>{Math.round(progressPercentage)}%</Text>
          </View>
        </View>
      )}
    </View>
  )
}

export default Header
