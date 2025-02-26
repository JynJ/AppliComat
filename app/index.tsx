import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../assets/colors';
import { StatusBar } from 'expo-status-bar'; // Si vous utilisez Expo

export default function Accueil() {
  const [isActive, setIsActive] = useState(false); // État pour gérer l'activation du logo
  const router = useRouter();

  // Choix conditionnel de l'image du logo
  const logo = isActive
    ? require('../assets/images/logoComat.png') // Logo actif
    : require('../assets/images/logoComat.png'); // Logo par défaut
 
  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        backgroundColor={Colors.primaryBackground} // Couleur de fond de la barre de statut
      />
      <View style={styles.container}>
        {/* Logo en haut de la View */}
        <View style={styles.logoContainer}>
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        </View>

        {/* Titre et slogan */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Plateforme de digitalisation COMAT</Text>
          <Text style={styles.slogan}>Digitalisation de plans industriels sur mesure</Text>
        </View>

        <View style={styles.logoPContainer}>
          <Image source={require('../assets/images/iconpliage.png')}style={styles.logoP} resizeMode="contain" />
        </View>

        {/* Boutons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('./Login')} // Redirection vers la page Login
          >
            <Text style={styles.buttonText}>Se connecter</Text>
          </TouchableOpacity>

          {/* <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('./Dashboard')} // Redirection vers la page Dashboard
          >
            <Text style={styles.buttonText}>Accéder au Dashboard</Text>
          </TouchableOpacity> */}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.primaryBackground,
  },
  container: {
    flex: 1,
    justifyContent: 'flex-start', // Aligner le contenu en haut
    alignItems: 'center',
  },
  logoContainer: {
    marginTop: -50, // Espacement en haut pour le logo
    marginBottom: 20, // Espacement en bas du logo
  },
  logoPContainer: {
    marginTop:30,
    width: 400, // Largeur du logo
    height: 150, // Hauteur du logo
    marginBottom:20,
  },

  logo: {
    width: 350, // Largeur du logo
    height: 150, // Hauteur du logo
  },
  logoP: {
    width: 390, // Largeur du logo
    height: 400, // Hauteur du logo
    
  },
  textContainer: {
    alignItems: 'center',
    marginTop: -50, // Espacement en bas du texte
  },
  title: {
    fontSize: 25,
    color: Colors.white,
    marginBottom: 10, // Espacement en bas du titre
  },
  slogan: {
    fontSize: 16,
    color: Colors.white,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    marginTop:250
  },
  button: {
    backgroundColor: Colors.secondary, // Couleur de fond du bouton
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
    marginVertical: 10,
    width: '80%', // Largeur du bouton
    alignItems: 'center',
  },
  buttonText: {
    color: Colors.white, // Couleur du texte du bouton
    fontSize: 16,
  },
});