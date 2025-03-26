import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Dashboard() {
  const router = useRouter();

  const menuItems = [
    {
      title: "Création d'un projet",
      onPress: () => router.push('/authenticated/ProfilSelection'), // Redirection vers la sélection de profil
    },
    {
      title: 'Projets en cours',
      onPress: () => router.push('./authenticated/ProjetsEnCours'), // Placeholder pour afficher les projets en cours
    },
    {
      title: 'Documentation',
      onPress: () => router.push('./authenticated/Documentation'), // Placeholder pour rediriger vers la documentation
    },
  ];

  return (
    <View style={styles.container}>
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
});
