import react from "react";
import { Pressable, Text, View } from "react-native";
import { useNavigation } from "@react-navigation/native";

export const Home = () => {
  const navigation = useNavigation();
  return (
    <View>
      <Text>Home</Text>
      <Pressable
        style={{
          backgroundColor: "#ccc",
          padding: 10,
          margin: 10,
          borderRadius: 20,
        }}
        onPress={() => navigation.navigate("Settings")}
      >
        <Text>Ir a Configuraciones</Text>
      </Pressable>
    </View>
  );
};
