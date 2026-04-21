import React from "react";
import { View } from "react-native";
import { Card, Text } from "react-native-paper";

export default function LoginScreen() {
  return (
    <View className="h-98 flex justify-center items-center bg-gray-100 px-6">
      {/* Card container */}
      <Card className="w-full flex  p-10 rounded-2xl justify-between space-y-5">
        <Text className="text-2xl font-bold justify-center mb-6">Login</Text>
      </Card>
    </View>
  );
}
