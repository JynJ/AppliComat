// app/(authenticated)/_layout.tsx
import { Stack } from 'expo-router';
import { Drawer } from 'expo-router/drawer';
import { useState, useEffect } from 'react';

export default function AuthenticatedLayout() {
  // // Pour les tests, on force l'authentification
  // const [isAuthenticated, setIsAuthenticated] = useState(true);

  // useEffect(() => {
  //   // À activer plus tard avec une vérification réelle
  //   // const checkAuth = async () => { /* logique d'authentification */ };
  //   // checkAuth();
  // }, []);

  // if (!isAuthenticated) {
  //   return null; // Redirige vers login si non authentifié (à implémenter avec navigation)
  // }

  return (
    
    <Drawer screenOptions={{ headerShown: false }}>
      <Drawer.Screen
        name="Dashboard"
        options={{
          title: 'Tableau de bord',
          headerShown: true, // Masque l'en-tête si désiré
        }}
      />
      <Drawer.Screen
        name="NouveauProjet"
        options={{
          title: 'Nouveau Projet',
          headerShown: true,
        }}
      />
      <Drawer.Screen
        name="Notification"
        options={{
          title: 'Notification',
          headerShown: true,
        }}
      />

      {/* Écran Historique */}
      <Drawer.Screen
        name="Historique"
        options={{
          title: 'Historique',
          headerShown: true,
        }}
      />

      {/* Écran Paramètres */}
      <Drawer.Screen
        name="Parametres"
        options={{
          title: 'Paramètres',
          headerShown: true,
        }}
      />
    </Drawer>
  );
}