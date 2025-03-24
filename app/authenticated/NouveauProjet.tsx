import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet} from 'react-native';
import { Picker } from '@react-native-picker/picker';

export default function InformationScreen() {
  return (
    <View style={styles.container}>
      {/* Logo */}
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      </View>

      {/* Titre */}
      <Text style={styles.title}>Information</Text>

      {/* Formulaire */}
      <View style={styles.form}>
        {/* Référence Chantier */}
        <TextInput
          placeholder="Référence chantier"
          placeholderTextColor="#999"
          style={styles.input}
        />

        {/* Matière (Picker) */}
        <Picker
          style={styles.input}
          selectedValue="Matière"
          onValueChange={(itemValue) => console.log(itemValue)}
        >
          <Picker.Item label="Matière" value="" />
          <Picker.Item label="Acier" value="acier" />
          <Picker.Item label="Aluminium" value="aluminium" />
        </Picker>

        {/* RAL (Picker) */}
        <Picker
          style={styles.input}
          selectedValue="RAL"
          onValueChange={(itemValue) => console.log(itemValue)}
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
          style={styles.input}
        />

        {/* Longueur */}
        <TextInput
          placeholder="Longueur"
          placeholderTextColor="#999"
          keyboardType="numeric"
          style={styles.input}
        />

        {/* Bouton Valider */}
        <TouchableOpacity style={styles.button}>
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
