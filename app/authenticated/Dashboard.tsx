// app/(authenticated)/Dashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../context/AuthContext';

export default function Dashboard() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  const menuItems = [
    { 
      title: "Création d'un projet", 
      onPress: () => router.push('/authenticated/ProfilSelection') 
    },
    { 
      title: 'Projets en cours', 
      onPress: () => console.log('Projets en cours') 
    },
    { 
      title: 'Documentation', 
      onPress: () => console.log('Documentation') 
    },
  ];

  return (
    <View style={styles.container}>
      {/* Logo en haut */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      </View>
      
      {/* Message de bienvenue avec le nom de l'utilisateur */}
      <Text style={styles.welcome}>
        Bienvenue, {user?.nom || 'Utilisateur'}
      </Text>
      
      {/* Titre */}
      <Text style={styles.title}>Dashboard</Text>

      {/* Boutons d'action */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Bouton de déconnexion */}
      <TouchableOpacity style={styles.logoutButton} onPress={signOut}>
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24394E',
    paddingVertical: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoContainer: {
    position: 'absolute',
    top: 40,
    alignItems: 'center',
  },
  logoText: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  welcome: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 10,
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 30,
  },
  menuContainer: {
    width: '100%',
    paddingHorizontal: 20,
  },
  menuItem: {
    backgroundColor: '#C62828',
    paddingVertical: 15,
    borderRadius: 8,
    marginBottom: 20,
    alignItems: 'center',
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  logoutButton: {
    marginTop: 40,
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
