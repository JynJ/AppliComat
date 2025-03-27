// app/(authenticated)/ProfilSelection.tsx

import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import nestedStructure from '../../data/filtres_matiere2.json';

const FORMES = [
  { id: '1', name: 'Plaque' },
  { id: '2', name: 'Cornière Face Vue ext' },
  { id: '3', name: 'Cornière Face Vue int' },
  { id: '4', name: 'Pliage en U Face Vue ext' },
  { id: '5', name: 'Pliage en U Face Vue int' },
  { id: '6', name: 'Bavette Face Vue ext' },
  { id: '7', name: 'Bavette Face Vue int' },
  { id: '8', name: 'Bavette goutte d’eau' },
  { id: '9', name: 'Pliage d’appui' },
  { id: '10', name: 'Profilé' },
  { id: '11', name: 'Omega Face Vue ext' },
  { id: '12', name: 'Omega Face Vue int' },
];

export default function ProfilSelection() {
  const router = useRouter();
  const [formeChoisie, setFormeChoisie] = useState<string | null>(null);
  const [matiereChoisie, setMatiereChoisie] = useState('');
  const [finitionChoisie, setFinitionChoisie] = useState('');
  const [epaisseurChoisie, setEpaisseurChoisie] = useState('');
  const [ralChoisi, setRalChoisi] = useState('');
  const [laquage, setLaquage] = useState('');

  const matieres = Object.keys(nestedStructure);
  const finitions = matiereChoisie && nestedStructure[matiereChoisie] ? Object.keys(nestedStructure[matiereChoisie]) : [];
  const epaisseurs = (matiereChoisie && finitionChoisie && nestedStructure[matiereChoisie][finitionChoisie]) ? Object.keys(nestedStructure[matiereChoisie][finitionChoisie]) : [];
  const rals = (matiereChoisie && finitionChoisie && epaisseurChoisie && nestedStructure[matiereChoisie][finitionChoisie][epaisseurChoisie]) ? nestedStructure[matiereChoisie][finitionChoisie][epaisseurChoisie].ral : [];

  const changerMatiere = (val: string) => {
    setMatiereChoisie(val);
    setFinitionChoisie('');
    setEpaisseurChoisie('');
    setRalChoisi('');
  };

  const changerFinition = (val: string) => {
    setFinitionChoisie(val);
    setEpaisseurChoisie('');
    setRalChoisi('');
  };

  const changerEpaisseur = (val: string) => {
    setEpaisseurChoisie(val);
    setRalChoisi('');
  };

  const selectionnerForme = (nom: string) => {
    setFormeChoisie(nom);
  };

  const renderFormeItem = ({ item }) => {
    const selectionnee = item.name === formeChoisie;
    return (
      <TouchableOpacity style={[styles.carte, selectionnee && styles.carteSelectionnee]} onPress={() => selectionnerForme(item.name)}>
        <Text style={styles.texteCarte}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const valider = () => {
    if (!formeChoisie || !matiereChoisie || !finitionChoisie || !epaisseurChoisie || !ralChoisi || !laquage) return;
    console.log("Forme:", formeChoisie);
    console.log("Matière:", matiereChoisie);
    console.log("Finition:", finitionChoisie);
    console.log("Epaisseur:", epaisseurChoisie);
    console.log("RAL:", ralChoisi);
    console.log("Sens de laquage:", laquage);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>🛠️ Choisir la forme de base de votre pliage</Text>
      <FlatList
        data={FORMES}
        keyExtractor={(item) => item.id}
        renderItem={renderFormeItem}
        numColumns={2}
        columnWrapperStyle={styles.colonneWrapper}
        contentContainerStyle={styles.contenuListe}
      />

      {["Matière", "Finition", "Épaisseur", "RAL", "Sens de laquage"].map((titre, i) => (
        <View key={i}>
          <Text style={styles.sousTitre}>{titre}</Text>
          <View style={styles.conteneurPicker}>
            <Picker
              selectedValue={
                titre === 'Matière' ? matiereChoisie :
                titre === 'Finition' ? finitionChoisie :
                titre === 'Épaisseur' ? epaisseurChoisie :
                titre === 'RAL' ? ralChoisi :
                laquage
              }
              onValueChange={
                titre === 'Matière' ? changerMatiere :
                titre === 'Finition' ? changerFinition :
                titre === 'Épaisseur' ? changerEpaisseur :
                titre === 'RAL' ? setRalChoisi :
                setLaquage
              }
              style={styles.picker}
              enabled={
                titre === 'Matière' ? true :
                titre === 'Finition' ? !!matiereChoisie :
                titre === 'Épaisseur' ? !!finitionChoisie :
                titre === 'RAL' ? !!epaisseurChoisie :
                true
              }
            >
              <Picker.Item label={`Sélectionnez ${titre.toLowerCase()}`} value="" />
              {(titre === 'Matière' ? matieres :
                titre === 'Finition' ? finitions :
                titre === 'Épaisseur' ? epaisseurs :
                titre === 'RAL' ? rals :
                ['Intérieur', 'Extérieur', 'Les deux']
              ).map((val, j) => (
                <Picker.Item key={j} label={val} value={val} />
              ))}
            </Picker>
          </View>
        </View>
      ))}

      <TouchableOpacity style={styles.boutonValider} onPress={valider} disabled={!formeChoisie || !matiereChoisie || !finitionChoisie || !epaisseurChoisie || !ralChoisi || !laquage}>
        <Text style={styles.texteBoutonValider}>✅ Valider</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B2B34',
    paddingTop: 40,
    paddingHorizontal: 20,
  },
  titre: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
  },
  sousTitre: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 5,
  },
  colonneWrapper: {
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  contenuListe: {
    paddingBottom: 20,
  },
  carte: {
    backgroundColor: '#324D5C',
    borderRadius: 10,
    width: '48%',
    alignItems: 'center',
    padding: 12,
    marginBottom: 10,
    elevation: 3,
  },
  carteSelectionnee: {
    backgroundColor: '#46B29D',
  },
  texteCarte: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  conteneurPicker: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    marginBottom: 10,
    elevation: 2,
  },
  picker: {
    height: 44,
    width: '100%',
  },
  boutonValider: {
    backgroundColor: '#EF5350',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  texteBoutonValider: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
