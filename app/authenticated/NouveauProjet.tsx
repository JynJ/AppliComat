import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function NouveauProjet({ navigation }: any) {
  const [reference, setReference] = useState('');
  const [matiere, setMatiere] = useState('');
  const [ral, setRal] = useState('');
  const [epaisseur, setEpaisseur] = useState('');
  const [longueur, setLongueur] = useState('');

  // Fonction pour sauvegarder le projet
  const handleSaveProject = async () => {
    if (!reference || !matiere || !ral || !epaisseur || !longueur) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    const newProject = {
      reference,
      matiere,
      ral,
      epaisseur,
      longueur,
      status: 'En cours',
      createdAt: new Date().toISOString(),
    };

    try {
      // Récupérer les projets existants
      const existingProjectsJSON = await AsyncStorage.getItem('projects_in_progress');
      const existingProjects = existingProjectsJSON ? JSON.parse(existingProjectsJSON) : [];

      // Ajouter le nouveau projet
      await AsyncStorage.setItem(
        'projects_in_progress',
        JSON.stringify([...existingProjects, newProject])
      );

      Alert.alert('Succès', 'Projet sauvegardé avec succès.');
      navigation.navigate('Dashboard'); // Redirige vers le Dashboard
    } catch (error) {
      console.error('Erreur lors de la sauvegarde du projet:', error);
      Alert.alert('Erreur', 'Impossible de sauvegarder le projet.');
    }
  };

  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      </View>

      {/* Titre */}
      <Text style={styles.title}>Nouveau Projet</Text>

      {/* Formulaire */}
      <View style={styles.form}>
        {/* Référence Chantier */}
        <TextInput
          placeholder="Référence chantier"
          placeholderTextColor="#999"
          value={reference}
          onChangeText={(text) => setReference(text)}
          style={styles.input}
        />

        {/* Matière (Picker) */}
        <Picker
          selectedValue={matiere}
          onValueChange={(itemValue) => setMatiere(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="Matière" value="" />
          <Picker.Item label="Acier" value="acier" />
          <Picker.Item label="Aluminium" value="aluminium" />
        </Picker>

        {/* RAL (Picker) */}
        <Picker
          selectedValue={ral}
          onValueChange={(itemValue) => setRal(itemValue)}
          style={styles.input}
        >
          <Picker.Item label="RAL" value="" />
          <Picker.Item label="RAL 7016" value="7016" />
          <Picker.Item label="RAL 9005" value="9005" />
        </Picker>

        {/* Épaisseur */}
        <TextInput
          placeholder="Épaisseur"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={epaisseur}
          onChangeText={(text) => setEpaisseur(text)}
          style={styles.input}
        />

        {/* Longueur */}
        <TextInput
          placeholder="Longueur"
          placeholderTextColor="#999"
          keyboardType="numeric"
          value={longueur}
          onChangeText={(text) => setLongueur(text)}
          style={styles.input}
        />

        {/* Bouton Valider */}
        <TouchableOpacity style={styles.button} onPress={handleSaveProject}>
          <Text style={styles.buttonText}>Valider</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24394E', // Couleur de fond
    padding: 20,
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
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'bold',
  },
  form: {
    flex: 1,
    justifyContent: 'center',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#000000',
    marginBottom: 15,
    elevation: 2, // Ombre pour effet surélevé
  },
  button: {
    backgroundColor: '#C62828', // Rouge pour le bouton "Valider"
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
