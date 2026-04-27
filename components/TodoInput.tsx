import { createHomeStyles } from '@/assets/styles/home.styles';
import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme'
import { Ionicons } from '@expo/vector-icons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert } from 'react-native'

const TodoInput = () => {
  const { colors } = useTheme();
  const homeStyles = createHomeStyles(colors);
  const [input, setInput] = useState("");
  const addTodo = useMutation(api.todos.addTodo);
  const handleAddTodo = async () => {
    if (input.trim()) {
      try {
        await addTodo({ text: input })
        setInput("")
      }
      catch (error) {
        Alert.alert("Error", "Failed to add todo")
      }
    }
  }
  return (
    <View style={homeStyles.inputSection}>
      <View style={homeStyles.inputWrapper}>
        <TextInput
          style={homeStyles.input}
          placeholder="What needs to be done?"
          value={input}
          onChangeText={setInput}
          onSubmitEditing={handleAddTodo}
          placeholderTextColor={colors.textMuted}
        />
        <TouchableOpacity style={homeStyles.addButton} onPress={handleAddTodo} disabled={!input.trim()} activeOpacity={0.8}>
          <LinearGradient
            colors={input.trim() ? colors.gradients.primary : colors.gradients.muted}
            style={[homeStyles.addButton, !input.trim() && homeStyles.addButtonDisabled]}
          >
            <Ionicons name="add" size={24} color="#ffffff" />
          </LinearGradient>
        </TouchableOpacity>
      </View>
      <Text></Text>
    </View>
  )
}

export default TodoInput
