// app/(authenticated)/_layout.tsx
import { Drawer } from 'expo-router/drawer';
import { useState, useEffect } from 'react';

export default function AuthenticatedLayout() {
  // Pour les tests, on force l'authentification
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  useEffect(() => {
    // À activer plus tard avec une vérification réelle
    // const checkAuth = async () => { /* logique d'authentification */ };
    // checkAuth();
  }, []);

  if (!isAuthenticated) {
    return null; // Redirige vers login si non authentifié (à implémenter avec navigation)
  }

  return (
    <Drawer>
      <Drawer.Screen
        name="Dashboard"
        options={{
          title: 'Tableau de bord',
          headerShown: false, // Masque l'en-tête si désiré
        }}
      />
      <Drawer.Screen
        name="NouveauProjet"
        options={{
          title: 'Nouveau Projet',
          headerShown: false,
        }}
      />
    </Drawer>
  );
}