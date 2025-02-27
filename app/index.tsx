import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Colors } from '../assets/colors';
import { StatusBar } from 'expo-status-bar';

export default function Accueil() {
  const router = useRouter();
  const [isActive, setIsActive] = useState(false); // À conserver si vous prévoyez un changement de logo

  // Choix conditionnel de l'image du logo (simplifié, à ajuster si besoin)
  const logo = require('../assets/images/logoComat.png');

  // Calcul dynamique de la hauteur pour s'adapter aux écrans
  const { height } = Dimensions.get('window');
  const buttonTopMargin = height * 0.3; // 30% de la hauteur de l'écran

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={Colors.primaryBackground} />
      <View style={styles.container}>
        {/* Logo en haut de la View */}
        <View style={styles.logoContainer}>
          <TouchableOpacity onPress={() => setIsActive(!isActive)}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          </TouchableOpacity>
        </View>

        {/* Titre et slogan */}
        <View style={styles.textContainer}>
          <Text style={styles.title}>Plateforme de digitalisation COMAT</Text>
          <Text style={styles.slogan}>Digitalisation de plans industriels sur mesure</Text>
        </View>

        {/* Image de pliage */}
        <View style={styles.logoPContainer}>
          <Image source={require('../assets/images/iconpliage.png')} style={styles.logoP} resizeMode="contain" />
        </View>

        {/* Boutons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('./Login')}
            activeOpacity={0.7} // Feedback tactile
          >
            <Text style={styles.buttonText}>Se connecter</Text>
          </TouchableOpacity>
          {/* Bouton commenté, à décommenter si nécessaire après connexion */}
          {/* <TouchableOpacity
            style={styles.button}
            onPress={() => router.push('/(authenticated)/Dashboard')}
            activeOpacity={0.7}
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
    // justifyContent: 'space-between', // Répartit l'espace entre les éléments
    alignItems: 'center',
    paddingBottom: 20, // Espacement en bas
  },
  logoContainer: {
    marginTop: 50,
    marginBottom: 20,
  },
  logoPContainer: {
    marginTop: 30,
    width: 400,
    height: 150,
    marginBottom: 20,
  },
  logo: {
    width: 350,
    height: 150,
  },
  logoP: {
    width: 390,
    height: 400,
  },
  textContainer: {
    alignItems: 'center',
    marginTop: -50,
  },
  title: {
    fontSize: 25,
    color: Colors.white,
    marginBottom: 10,
  },
  slogan: {
    fontSize: 16,
    color: Colors.white,
    textAlign: 'center',
  },
  buttonContainer: {
    width: '100%',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 250, // Remplacé par un calcul dynamique
  },
  button: {
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    elevation: 2, // Ombre légère pour Android
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});