import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, ScrollView } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';
import { useAuth } from '../../context/AuthContext';
import { useRouter } from 'expo-router';

export default function AdminSidebar(props) {
  const { user, signOut } = useAuth();
  const router = useRouter();

  const menuItems = [
    { 
      title: 'Tableau de Bord', 
      // icon: require('../../assets/images/dashboard.png'), 
      route: '/Dashboard' 
    },
    { 
      title: 'Projets', 
      // icon: require('../../assets/images/folder.png'), 
      route: '/Projects' 
    },
    { 
      title: 'Utilisateurs', 
      // icon: require('../../assets/images/users.png'), 
      route: '/Users' 
    },
    { 
      title: 'Rapports', 
      // icon: require('../../assets/images/chart.png'), 
      route: '/Reports' 
    },
    { 
      title: 'Paramètres', 
      // icon: require('../../assets/images/settings.png'), 
      route: '/Settings' 
    },
  ];

  return (
    <DrawerContentScrollView {...props} style={styles.container}>
      {/* En-tête du Sidebar avec Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
        <Text style={styles.adminBadge}>ADMIN</Text>
      </View>

      {/* Profil Administrateur */}
      <View style={styles.profileContainer}>
        <View style={styles.avatarContainer}>
          <Text style={styles.avatarText}>{user?.nom?.charAt(0) || 'A'}</Text>
        </View>
        <Text style={styles.userName}>{user?.nom || 'Administrateur'}</Text>
        <Text style={styles.userEmail}>{user?.email || 'admin@comat.fr'}</Text>
      </View>

      {/* Séparateur */}
      <View style={styles.separator} />

      {/* Menu Items */}
      <ScrollView style={styles.menuContainer}>
        {menuItems.map((item, index) => (
          <TouchableOpacity 
            key={index} 
            style={styles.menuItem}
            onPress={() => router.push(item.route)}
          >
            <Image source={item.icon} style={styles.menuIcon} />
            <Text style={styles.menuText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Bouton de déconnexion */}
      <TouchableOpacity style={styles.logoutContainer} onPress={signOut}>
        <Image 
          source={require('../../assets/images/logout.png')} 
          style={styles.logoutIcon} 
        />
        <Text style={styles.logoutText}>Déconnexion</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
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
    paddingHorizontal: 20,
  },
  logoText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  adminBadge: {
    marginTop: 5,
    fontSize: 12,
    color: '#FFFFFF',
    backgroundColor: '#C62828',
    paddingHorizontal: 10,
    paddingVertical: 2,
    borderRadius: 10,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  avatarContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#C62828',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 30,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  userEmail: {
    fontSize: 12,
    color: '#AAAAAA',
  },
  separator: {
    height: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 20,
    marginBottom: 20,
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
  },
  menuIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    tintColor: '#FFFFFF',
  },
  menuText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
  logoutContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 'auto',
    marginBottom: 20,
  },
  logoutIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
    tintColor: '#FFFFFF',
  },
  logoutText: {
    fontSize: 16,
    color: '#FFFFFF',
  },
});
