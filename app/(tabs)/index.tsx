import { Text, TouchableOpacity, View } from "react-native";
import { Link } from "expo-router";
import useTheme from "@/hooks/useTheme";
import { useMutation } from 'convex/react'
import { api } from '@/convex/_generated/api'

export default function Index() {
  const { toggleDarkMode } = useTheme();
  const addTodo = useMutation(api.todos.addTodo);
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
      <TouchableOpacity onPress={toggleDarkMode}>
        <Text>Toogle dark mode</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => addTodo({ text: "Say my name!" })}>
        <Text>Heh</Text>
      </TouchableOpacity>
    </View>
  );
}
