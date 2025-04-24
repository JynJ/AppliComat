// app/_layout.tsx
import { Stack } from 'expo-router';
import { Slot } from 'expo-router';
import { AuthProvider } from '../context/AuthContext';

export default function RootLayout() {
  return (
    <AuthProvider>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Accueil', headerShown: false }} />
        <Stack.Screen name="Login" options={{ title: 'Connexion', headerShown: false }} />
        <Stack.Screen name="Inscription" options={{ title: 'Inscription', headerShown: false }} />
        <Stack.Screen 
          name="authenticated" 
          options={{ 
            headerShown: false,
            // Empêcher le retour vers les écrans de connexion
            gestureEnabled: false 
          }} 
        />
      </Stack>
    </AuthProvider>
  );
}
