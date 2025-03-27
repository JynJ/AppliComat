import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import AsyncStorage from '@react-native-async-storage/async-storage';

// 1) Charger le JSON (vérifie le chemin relatif)
import nestedStructure from '../../data/filtres_matiere.json';

export default function NouveauProjet({ navigation }: any) {
  // Champs du formulaire
  const [reference, setReference] = useState('');
  const [longueur, setLongueur] = useState('');

  // États pour la cascade de sélection
  const [selectedMatiere, setSelectedMatiere] = useState('');
  const [selectedFinition, setSelectedFinition] = useState('');
  const [selectedEpaisseur, setSelectedEpaisseur] = useState('');

  // 2) Liste des matières : les clés de nestedStructure
  const materials = Object.keys(nestedStructure);

  // 3) Liste des finitions disponibles pour la matière sélectionnée
  const finishes = selectedMatiere && nestedStructure[selectedMatiere]
    ? Object.keys(nestedStructure[selectedMatiere])
    : [];

  // 4) Liste des épaisseurs pour la combinaison matière + finition
  const thicknesses =
    selectedMatiere && selectedFinition && nestedStructure[selectedMatiere][selectedFinition]
      ? nestedStructure[selectedMatiere][selectedFinition]
      : [];

  // Quand la matière change, on réinitialise finition et épaisseur
  const handleChangeMatiere = (value: string) => {
    setSelectedMatiere(value);
    setSelectedFinition('');
    setSelectedEpaisseur('');
  };

  // Quand la finition change, on réinitialise l'épaisseur
  const handleChangeFinition = (value: string) => {
    setSelectedFinition(value);
    setSelectedEpaisseur('');
  };

  // Fonction pour sauvegarder le projet
  const handleSaveProject = async () => {
    // Vérifier que tous les champs sont remplis
    if (!reference || !longueur || !selectedMatiere || !selectedFinition || !selectedEpaisseur) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }

    const newProject = {
      reference,
      matiere: selectedMatiere,
      finition: selectedFinition,
      epaisseur: selectedEpaisseur,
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
    <ScrollView style={styles.container}>
      {/* Logo ou titre */}
      <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      <Text style={styles.title}>Nouveau Projet</Text>

      {/* Référence Chantier */}
      <TextInput
        placeholder="Référence chantier"
        placeholderTextColor="#999"
        value={reference}
        onChangeText={setReference}
        style={styles.input}
      />

      {/* Longueur */}
      <TextInput
        placeholder="Longueur (mm)"
        placeholderTextColor="#999"
        keyboardType="numeric"
        value={longueur}
        onChangeText={setLongueur}
        style={styles.input}
      />

      {/* Matière (Picker) */}
      <Text style={styles.label}>Matière</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedMatiere}
          onValueChange={handleChangeMatiere}
          style={styles.picker}
        >
          <Picker.Item label="Sélectionnez une matière" value="" />
          {materials.map((mat, index) => (
            <Picker.Item key={index} label={mat} value={mat} />
          ))}
        </Picker>
      </View>

      {/* Finition (Picker) */}
      <Text style={styles.label}>Finition</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedFinition}
          onValueChange={handleChangeFinition}
          enabled={!!selectedMatiere}
          style={styles.picker}
        >
          <Picker.Item label="Sélectionnez une finition" value="" />
          {finishes.map((fin, index) => (
            <Picker.Item key={index} label={fin} value={fin} />
          ))}
        </Picker>
      </View>

      {/* Épaisseur (Picker) */}
      <Text style={styles.label}>Épaisseur</Text>
      <View style={styles.pickerContainer}>
        <Picker
          selectedValue={selectedEpaisseur}
          onValueChange={(val) => setSelectedEpaisseur(val)}
          enabled={!!selectedFinition}
          style={styles.picker}
        >
          <Picker.Item label="Sélectionnez une épaisseur" value="" />
          {thicknesses.map((epi, index) => (
            <Picker.Item key={index} label={epi} value={epi} />
          ))}
        </Picker>
      </View>

      {/* Bouton Valider */}
      <TouchableOpacity
        style={[
          styles.button,
          (!reference || !longueur || !selectedMatiere || !selectedFinition || !selectedEpaisseur) && styles.disabledButton,
        ]}
        onPress={handleSaveProject}
        disabled={!reference || !longueur || !selectedMatiere || !selectedFinition || !selectedEpaisseur}
      >
        <Text style={styles.buttonText}>Valider</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// -- STYLES --
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24394E',
    padding: 20,
  },
  logoText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
    fontWeight: 'bold',
  },
  label: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    color: '#000000',
    marginBottom: 15,
    elevation: 2,
  },
  pickerContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    marginBottom: 15,
  },
  picker: {
    height: 40,
    width: '100%',
  },
  button: {
    backgroundColor: '#C62828',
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
  disabledButton: {
    opacity: 0.5,
  },
});
