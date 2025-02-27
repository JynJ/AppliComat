// app/(authenticated)/Dashboard.tsx
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useDrawerStatus, useDrawerToggle } from 'expo-router';
import { useRouter } from 'expo-router';
import { Colors } from '../../assets/colors'; // Ajustez le chemin selon votre structure

export default function Dashboard() {
  const drawerStatus = useDrawerStatus();
  const toggleDrawer = useDrawerToggle();
  const router = useRouter();

  // Simulation manuelle pour tester (sans hooks pour l'instant)
  const handleToggleDrawer = () => {
    // À implémenter si nécessaire (par exemple, avec un état global)
    console.log('Toggle drawer');
  };

  // Icônes simulées (remplacez par des images réelles si disponibles)
  const icons = {
    notification: require('../../assets/images/notification.png'), // À adapter
    historique: require('../../assets/images/historique.png'), // À adapter
    parametres: require('../../assets/images/parametres.png'), // À adapter
    deconnexion: require('../../assets/images/logout.png'), // À adapter
  };

  const menuItems = [
    { title: 'Notification', icon: icons.notification, onPress: () => console.log('Notification') },
    { title: 'Historique', icon: icons.historique, onPress: () => console.log('Historique') },
    { title: 'Paramètres', icon: icons.parametres, onPress: () => console.log('Paramètres') },
    { title: 'Création d’un projet', icon: null, onPress: () => router.push('./authenticated/NouveauProjet') },
    { title: 'Projets en cours', icon: null, onPress: () => console.log('Projets en cours') },
    { title: 'Documentation', icon: null, onPress: () => console.log('Documentation') },
    { title: 'Déconnexion', icon: icons.deconnexion, onPress: () => router.push('/') },
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Dashboard Client</Text>

      {/* Bouton pour ouvrir la sidebar (facultatif si le geste suffit) */}
      {drawerStatus === 'closed' && (
        <TouchableOpacity style={styles.button} >
          <Text style={styles.buttonText}>Ouvrir la sidebar</Text>
        </TouchableOpacity>
      )}

      {/* Contenu du dashboard (à personnaliser) */}
      <View style={styles.content}>
        <Text style={styles.subtitle}>Bienvenue sur votre tableau de bord !</Text>
        {/* Ajoutez ici votre contenu (ex. : liste de projets) */}
      </View>

      {/* Sidebar (gérée par Drawer, ce code est indicatif) */}
      {/* Le Drawer gère les items, mais voici une structure pour référence */}
       {menuItems.map((item, index) => (
        <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
          {item.icon && <Image source={item.icon} style={styles.menuIcon} />}
          <Text style={styles.menuText}>{item.title}</Text>
        </TouchableOpacity>
      ))} 
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: Colors.primaryBackground || '#24394E',
  },
  title: {
    fontSize: 24,
    color: Colors.white || '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  subtitle: {
    fontSize: 18,
    color: Colors.white || '#FFFFFF',
    marginBottom: 10,
  },
  button: {
    backgroundColor: Colors.secondary || '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2,
  },
  buttonText: {
    color: Colors.white || '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    backgroundColor: '#2A4D69',
    marginVertical: 5,
    borderRadius: 5,
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  menuText: {
    color: '#D3D3D3',
    fontSize: 16,
  },
});