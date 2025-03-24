import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';

export default function Sidebar({ navigation }: any) {
  // Importez vos images locales
  const icons = {
    notification: require('../../assets/images/notification.png'), // Chemin vers l'image de notification
    historique: require('../../assets/images/historique.png'), // Chemin vers l'image d'historique
    parametres: require('../../assets/images/parametres.png'), // Chemin vers l'image des paramètres
    logout: require('../../assets/images/logout.png'), // Chemin vers l'image de déconnexion
  };

  const menuItems = [
   
    { title: "Création d'un projet", icon: null, onPress: () => navigation.navigate('NouveauProjet') },
    { title: 'Projets en cours', icon: null, onPress: () => console.log('Projets en cours') },
    { title: 'Documentation', icon: null, onPress: () => console.log('Documentation') },
  ];

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      </View>

      {/* Profil */}
      {/* <View style={styles.profileContainer}>
        <Image source={require('../../assets/images/profile.png')} style={styles.profileIcon} />
      </View> */}

      {/* Menu Items */}
      <View style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity key={index} style={styles.menuItem} onPress={item.onPress}>
            {item.icon && <Image source={item.icon} style={styles.menuIcon} />}
            <Text style={[styles.menuText, item.icon ? {} : styles.redButton]}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Déconnexion */}
      <TouchableOpacity style={styles.logoutContainer} onPress={() => navigation.navigate('Login')}>
        <Image source={icons.logout} style={styles.logoutIcon} />
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24394E',
    paddingVertical: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  logoText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  profileIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    justifyContent:'center',
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  menuText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  redButton: {
    backgroundColor: '#C62828',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    color: '#FFFFFF',
    textAlignVertical: 'center',
    textAlign: 'center',
  },
  logoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 'auto',
  },
  logoutIcon: {
    width: 24,
    height: 24,
  },
  logoutText: {
    fontSize: 16,
    color: '#FFFFFF',
    marginLeft: 10,
  },
});
