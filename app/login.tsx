import { useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Button, Card, Text, TextInput } from "react-native-paper";

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [secureText, setSecureText] = useState(true);

  const handleLogin = () => {
    router.replace("/home" as any);
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      className="flex-1 bg-gray-100"
    >
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }}
        className="px-6"
      >
        <Card className="w-full p-6 rounded-2xl">
          <Text variant="headlineMedium" className="text-center mb-6 font-bold">
            Connexion
          </Text>

          <TextInput
            label="Email"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            keyboardType="email-address"
            autoCapitalize="none"
            className="mb-4"
          />

          <TextInput
            label="Mot de passe"
            value={password}
            onChangeText={setPassword}
            mode="outlined"
            secureTextEntry={secureText}
            right={
              <TextInput.Icon
                icon={secureText ? "eye-off" : "eye"}
                onPress={() => setSecureText(!secureText)}
              />
            }
            className="mb-6"
          />

          <Button mode="contained" onPress={handleLogin} className="mb-4 py-1">
            Se connecter
          </Button>

          <View className="flex-row justify-center items-center mt-2">
            <Text>Pas encore de compte ? </Text>
            <Button
              mode="text"
              compact
              onPress={() => router.push("/register" as any)}
            >
              S'inscrire
            </Button>
          </View>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
