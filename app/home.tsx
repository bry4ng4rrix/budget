import React from "react";
import { View, ScrollView } from "react-native";
import { Button, Text, Card, Avatar, List } from "react-native-paper";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  const handleLogout = () => {
    router.replace("/login");
  };

  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="px-6 pt-12 pb-6">
        <View className="flex-row items-center mb-6">
          <Avatar.Icon size={56} icon="account" className="bg-blue-500" />
          <View className="ml-4">
            <Text variant="titleLarge" className="font-bold">
              Bienvenue
            </Text>
            <Text variant="bodyMedium" className="text-gray-600">
              Utilisateur
            </Text>
          </View>
        </View>

        <Card className="mb-4 rounded-xl">
          <Card.Content>
            <Text variant="titleMedium" className="mb-2 font-bold">
              Accueil
            </Text>
            <Text variant="bodyMedium">
              Vous êtes connecté à l'application. Explorez les fonctionnalités disponibles ci-dessous.
            </Text>
          </Card.Content>
        </Card>

        <List.Section>
          <List.Subheader>Menu</List.Subheader>
          <List.Item
            title="Profil"
            description="Gérer vos informations"
            left={(props) => <List.Icon {...props} icon="account-circle" />}
          />
          <List.Item
            title="Paramètres"
            description="Préférences de l'application"
            left={(props) => <List.Icon {...props} icon="cog" />}
          />
          <List.Item
            title="Notifications"
            description="Voir vos alertes"
            left={(props) => <List.Icon {...props} icon="bell" />}
          />
        </List.Section>

        <Button mode="outlined" onPress={handleLogout} className="mt-4 py-1" textColor="#ef4444">
          Se déconnecter
        </Button>
      </View>
    </ScrollView>
  );
}
