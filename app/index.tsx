import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Dimensions, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, Redirect } from 'expo-router';
import { Colors } from '../assets/colors';
import { StatusBar } from 'expo-status-bar';
import { useAuth } from '../context/AuthContext';

export default function Accueil() {
  const router = useRouter();
  const { session, isLoading } = useAuth();
  const [isActive, setIsActive] = useState(false);

  // Redirection vers Dashboard si déjà connecté
  if (session && !isLoading) {
    return <Redirect href="/authenticated/Dashboard" />;
  }

  // Choix conditionnel de l'image du logo
  const logo = require('../assets/images/logoComat.png');

  // Affichage d'un indicateur de chargement pendant la vérification
  if (isLoading) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator size="large" color={Colors.secondary || '#C62828'} />
      </View>
    );
  }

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
            onPress={() => router.push('/Login')}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>Se connecter</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={[styles.button, { backgroundColor: 'rgba(255,255,255,0.2)' }]}
            onPress={() => router.push('/Inscription')}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>S'inscrire</Text>
          </TouchableOpacity>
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
    alignItems: 'center',
    paddingBottom: 10,
  },
  loadingContainer: {
    justifyContent: 'center',
  },
  logoContainer: {
    marginTop: 25,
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
    paddingHorizontal: 10,
    marginTop: 250,
  },
  button: {
    backgroundColor: Colors.secondary,
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
    marginVertical: 10,
    width: '80%',
    alignItems: 'center',
    elevation: 2,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: '600',
  },
});
