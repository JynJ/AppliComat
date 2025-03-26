import { Stack } from 'expo-router';
import { useState, useEffect } from 'react';

export default function RootLayout() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // useEffect(() => {
  //   const checkAuth = async () => {
  //     // ajouter logique d'authentification (ex: vérifiction de token ou fMA)
  //     const authStatus = await /* votre logique */
  //     setIsAuthenticated(!!authStatus);
  //   };
  //   checkAuth();
  // }, []);
  // if (!isAuthenticated) {
    
  // }
return (
      <Stack>
        <Stack.Screen name="index" options={{ title: 'Accueil', headerShown: false }} />
        <Stack.Screen name="Login" options={{ title: 'Connexion', headerShown: false }} />
        <Stack.Screen name="Inscription" options={{ title: 'Inscription', headerShown: false }} />
        
      </Stack>
    );
  

  
}

