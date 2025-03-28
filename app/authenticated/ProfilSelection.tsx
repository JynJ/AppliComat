// app/authenticated/ProfilSelection.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Image,
  ImageSourcePropType,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useRouter } from 'expo-router';
import nestedData from '../../data/filtres_matiere2.json';

// Interface pour la structure des filtres de matières
interface FiltresMatiere {
  [matiere: string]: {
    [finition: string]: {
      [epaisseur: string]: {
        ral: string[];
      };
    };
  };
}

// Déclaration de nestedStructure en tant que FiltresMatiere
const nestedStructure = nestedData as FiltresMatiere;

// Interface et constante pour les formes
interface Forme {
  id: string;
  name: string;
  icon: ImageSourcePropType;
}

const FORMES: Forme[] = [
  { id: '1', name: 'Plaque', icon: require('../../assets/images/pliageIcon/plaque.png') },
  { id: '2', name: 'Cornière Face Vue ext', icon: require('../../assets/images/pliageIcon/corniere_face_ex.png') },
  { id: '3', name: 'Cornière Face Vue int', icon: require('../../assets/images/pliageIcon/corniere_face_in.png') },
  { id: '4', name: 'Pliage en U Face Vue ext', icon: require('../../assets/images/pliageIcon/u_ex.png') },
  { id: '5', name: 'Pliage en U Face Vue int', icon: require('../../assets/images/pliageIcon/u_in.png') },
  { id: '6', name: 'Bavette Face Vue ext', icon: require('../../assets/images/pliageIcon/bavette_ex.png') },
  { id: '7', name: 'Bavette Face Vue int', icon: require('../../assets/images/pliageIcon/bavette_ex.png') },
  { id: '8', name: 'Bavette goutte d’eau', icon: require('../../assets/images/pliageIcon/bavette_goutte.png') },
  { id: '9', name: 'Pliage d’appui', icon: require('../../assets/images/pliageIcon/appui.png') },
  { id: '10', name: 'Profilé', icon: require('../../assets/images/pliageIcon/profile_car.png') },
  { id: '11', name: 'Omega Face Vue ext', icon: require('../../assets/images/pliageIcon/omega_ex.png') },
  { id: '12', name: 'Omega Face Vue int', icon: require('../../assets/images/pliageIcon/omega_in.png') },
];

export default function ProfilSelection() {
  const router = useRouter();
  const [formeChoisie, setFormeChoisie] = useState<string | null>(null);
  const [matiereChoisie, setMatiereChoisie] = useState('');
  const [finitionChoisie, setFinitionChoisie] = useState('');
  const [epaisseurChoisie, setEpaisseurChoisie] = useState('');
  const [ralChoisi, setRalChoisi] = useState('');
  const [laquage, setLaquage] = useState('');

  // Récupération des clés du JSON
  const matieres = Object.keys(nestedStructure);
  const finitions =
    matiereChoisie && nestedStructure[matiereChoisie]
      ? Object.keys(nestedStructure[matiereChoisie])
      : [];
  const epaisseurs =
    matiereChoisie &&
    finitionChoisie &&
    nestedStructure[matiereChoisie][finitionChoisie]
      ? Object.keys(nestedStructure[matiereChoisie][finitionChoisie])
      : [];
  const rals =
    matiereChoisie &&
    finitionChoisie &&
    epaisseurChoisie &&
    nestedStructure[matiereChoisie][finitionChoisie][epaisseurChoisie]
      ? nestedStructure[matiereChoisie][finitionChoisie][epaisseurChoisie].ral
      : [];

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

  // Rendu de chaque item de la FlatList (liste des formes)
  const renderFormeItem = ({ item }: { item: Forme }) => {
    const selectionnee = item.name === formeChoisie;
    return (
      <TouchableOpacity
        style={[styles.carte, selectionnee && styles.carteSelectionnee]}
        onPress={() => selectionnerForme(item.name)}
      >
        <Image source={item.icon} style={styles.icon} />
        <Text style={styles.texteCarte}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const valider = () => {
    if (!formeChoisie || !matiereChoisie || !finitionChoisie || !epaisseurChoisie || !ralChoisi || !laquage) {
      alert('Veuillez remplir correctement tous les champs');
      return;
    }
  
    const supportedFormes = [
      'Plaque',
      'Cornière Face Vue ext',
      'Pliage en U Face Vue ext',
    ];
  
    const destination =
      supportedFormes.includes(formeChoisie)
        ? '/authenticated/PliageCroquis'
        : '/authenticated/PliageDessin';
  
    router.push({
      pathname: destination,
      params: { shape: formeChoisie },
    });
  
  };

  // Contenu statique en haut de la liste
  const renderHeader = () => (
    <View>
      <Text style={styles.titre}>🛠️ Choisir la forme de base de votre pliage</Text>
    </View>
  );

  // Contenu statique en bas de la liste : Pickers et bouton
  const renderFooter = () => (
    <View>
      {["Matière", "Finition", "Épaisseur", "RAL", "Sens de laquage"].map((titre, i) => (
        <View key={i}>
          <Text style={styles.sousTitre}>{titre}</Text>
          <View style={styles.conteneurPicker}>
            <Picker
              selectedValue={
                titre === 'Matière'
                  ? matiereChoisie
                  : titre === 'Finition'
                  ? finitionChoisie
                  : titre === 'Épaisseur'
                  ? epaisseurChoisie
                  : titre === 'RAL'
                  ? ralChoisi
                  : laquage
              }
              onValueChange={
                titre === 'Matière'
                  ? changerMatiere
                  : titre === 'Finition'
                  ? changerFinition
                  : titre === 'Épaisseur'
                  ? changerEpaisseur
                  : titre === 'RAL'
                  ? setRalChoisi
                  : setLaquage
              }
              style={styles.picker}
              enabled={
                titre === 'Matière'
                  ? true
                  : titre === 'Finition'
                  ? !!matiereChoisie
                  : titre === 'Épaisseur'
                  ? !!finitionChoisie
                  : titre === 'RAL'
                  ? !!epaisseurChoisie
                  : true
              }
            >
              <Picker.Item label={`Sélectionnez ${titre.toLowerCase()}`} value="" />
              {(titre === 'Matière'
                ? matieres
                : titre === 'Finition'
                ? finitions
                : titre === 'Épaisseur'
                ? epaisseurs
                : titre === 'RAL'
                ? rals
                : ['Intérieur', 'Extérieur', 'Les deux']
              ).map((val: string, j: number) => (
                <Picker.Item key={j} label={val} value={val} />
              ))}
            </Picker>
          </View>
        </View>
      ))}
      <TouchableOpacity
        style={styles.boutonValider}
        onPress={valider}
        disabled={!formeChoisie || !matiereChoisie || !finitionChoisie || !epaisseurChoisie || !ralChoisi || !laquage}
      >
        <Text style={styles.texteBoutonValider}>✅ Valider</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={FORMES}
      keyExtractor={(item) => item.id}
      renderItem={renderFormeItem}
      numColumns={2}
      columnWrapperStyle={styles.colonneWrapper}
      ListHeaderComponent={renderHeader}
      ListFooterComponent={renderFooter}
      contentContainerStyle={styles.contenuListe}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1B2B34',
  },
  titre: {
    fontSize: 22,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginVertical: 15,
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
    paddingHorizontal: 20,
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
  // icon: {
  //   width: 40,
  //   height: 40,
  //   marginBottom: 5,
  // },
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
