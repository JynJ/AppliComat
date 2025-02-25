import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Accueil' }} />
      <Stack.Screen name="Login" options={{ title: 'Connexion' }} />
      <Stack.Screen name="Dashboard" options={{ title: 'Dashboard' }} />
      <Stack.Screen name="NouveauProjet" options={{ title: 'Nouveau Projet' }} />
    </Stack>
  );
}
