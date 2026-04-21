import { useRouter } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, ScrollView, View } from "react-native";
import { Button, Card, Text, TextInput } from "react-native-paper";

export default function RegisterScreen() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [secureText, setSecureText] = useState(true);
  const [secureConfirm, setSecureConfirm] = useState(true);

  const handleRegister = () => {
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
            Inscription
          </Text>

          <TextInput
            label="Nom complet"
            value={name}
            onChangeText={setName}
            mode="outlined"
            className="mb-4"
          />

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
            className="mb-4"
          />

          <TextInput
            label="Confirmer le mot de passe"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            mode="outlined"
            secureTextEntry={secureConfirm}
            right={
              <TextInput.Icon
                icon={secureConfirm ? "eye-off" : "eye"}
                onPress={() => setSecureConfirm(!secureConfirm)}
              />
            }
            className="mb-6"
          />

          <Button
            mode="contained"
            onPress={handleRegister}
            className="mb-4 py-1"
          >
            S'inscrire
          </Button>

          <View className="flex-row justify-center items-center mt-2">
            <Text>Déjà un compte ? </Text>
            <Button
              mode="text"
              compact
              onPress={() => router.push("/login" as any)}
            >
              Se connecter
            </Button>
          </View>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
