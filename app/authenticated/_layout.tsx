// app/(authenticated)/_layout.tsx
import React from 'react';
import { Text, View, StyleSheet } from 'react-native';
import { Drawer } from 'expo-router/drawer';
import { Redirect } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function AuthenticatedLayout() {
  const { user, session, isLoading } = useAuth();

  // Pendant le chargement, afficher un indicateur
  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Chargement...</Text>
      </View>
    );
  }

  // Si pas de session, rediriger vers login
  if (!session) {
    return <Redirect href="/Login" />;
  }

  // Si l'utilisateur est authentifié, afficher le contenu protégé
  return (
    <Drawer screenOptions={{ headerShown: false }}>
      <Drawer.Screen name="Dashboard" options={{ title: 'Tableau de bord' }} />
      <Drawer.Screen name="Historique" options={{ title: 'Historique' }} />
      <Drawer.Screen name="Notification" options={{ title: 'Notifications' }} />
      <Drawer.Screen name="Parametres" options={{ title: 'Paramètres' }} />
      <Drawer.Screen name="ProfilSelection" options={{ title: 'Sélection de profil' }} />
      <Drawer.Screen name="PliageEsquisse" options={{ title: 'Esquisse de pliage' }} />
      <Drawer.Screen name="PliageDessin" options={{ title: 'Dessin de pliage' }} />
      <Drawer.Screen name="Summary" options={{ title: 'Résumé' }} />
      <Drawer.Screen 
        name="index" 
        options={{ 
          title: 'Accueil',
          drawerItemStyle: { display: 'none' } // Masque cette entrée dans le drawer
        }}
      />
    </Drawer>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#24394E',
  },
  loadingText: {
    fontSize: 18,
    color: '#FFFFFF',
  },
});
