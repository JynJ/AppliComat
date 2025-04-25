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

interface FiltresMatiere {
  [matiere: string]: {
    [finition: string]: {
      [epaisseur: string]: {
        ral: string[];
      };
    };
  };
}

const nestedStructure = nestedData as FiltresMatiere;

interface Forme {
  id: string;
  name: string;
  icon: ImageSourcePropType;
}

const FORMES: Forme[] = [
  { id: '1',  name: 'Plaque',                   icon: require('../../assets/images/pliageIcon/plaque.png') },
  { id: '2',  name: 'Cornière Face Vue ext',     icon: require('../../assets/images/pliageIcon/corniere_face_ex.png') },
  { id: '3',  name: 'Cornière Face Vue int',     icon: require('../../assets/images/pliageIcon/corniere_face_in.png') },
  { id: '4',  name: 'Pliage en U Face Vue ext',  icon: require('../../assets/images/pliageIcon/u_ex.png') },
  { id: '5',  name: 'Pliage en U Face Vue int',  icon: require('../../assets/images/pliageIcon/u_in.png') },
  { id: '6',  name: 'Bavette Face Vue ext',      icon: require('../../assets/images/pliageIcon/bavette_ex.png') },
  { id: '7',  name: 'Bavette Face Vue int',      icon: require('../../assets/images/pliageIcon/bavette_ex.png') },
  { id: '8',  name: 'Bavette goutte d’eau',      icon: require('../../assets/images/pliageIcon/bavette_goutte.png') },
  { id: '9',  name: 'Pliage d’appui',            icon: require('../../assets/images/pliageIcon/appui.png') },
  { id: '10', name: 'Profilé',                  icon: require('../../assets/images/pliageIcon/profile_car.png') },
  { id: '11', name: 'Omega Face Vue ext',       icon: require('../../assets/images/pliageIcon/omega_ex.png') },
  { id: '12', name: 'Omega Face Vue int',       icon: require('../../assets/images/pliageIcon/omega_in.png') },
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
  const finitions = matiereChoisie ? Object.keys(nestedStructure[matiereChoisie] || {}) : [];
  const epaisseurs = matiereChoisie && finitionChoisie
    ? Object.keys(nestedStructure[matiereChoisie][finitionChoisie] || {})
    : [];
  const rals = matiereChoisie && finitionChoisie && epaisseurChoisie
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
  const selectionnerForme = (nom: string) => setFormeChoisie(nom);

  const renderFormeItem = ({ item }: { item: Forme }) => {
    const selected = item.name === formeChoisie;
    return (
      <TouchableOpacity
        style={[styles.carte, selected && styles.carteSelectionnee]}
        onPress={() => selectionnerForme(item.name)}
      >
        <Image source={item.icon} style={styles.icon} />
        <Text style={styles.texteCarte}>{item.name}</Text>
      </TouchableOpacity>
    );
  };

  const valider = () => {
    if (!formeChoisie || !matiereChoisie || !finitionChoisie || !epaisseurChoisie || !ralChoisi || !laquage) {
      alert('Veuillez remplir tous les champs');
      return;
    }
    router.push({
      pathname: '/authenticated/PliageCroquis',
      params: { shape: formeChoisie },
    });
  };

  const renderHeader = () => (
    <Text style={styles.titre}>Choisir la forme de base de votre pliage</Text>
  );

  const renderFooter = () => (
    <View>
      {['Matière','Finition','Épaisseur','RAL','Sens de laquage'].map((titre, i) => (
        <View key={i}>
          <Text style={styles.sousTitre}>{titre}</Text>
          <View style={styles.conteneurPicker}>
            <Picker
              selectedValue={
                titre === 'Matière' ? matiereChoisie
                : titre === 'Finition' ? finitionChoisie
                : titre === 'Épaisseur' ? epaisseurChoisie
                : titre === 'RAL' ? ralChoisi
                : laquage
              }
              onValueChange={
                titre === 'Matière' ? changerMatiere
                : titre === 'Finition' ? changerFinition
                : titre === 'Épaisseur' ? changerEpaisseur
                : titre === 'RAL' ? setRalChoisi
                : setLaquage
              }
              style={styles.picker}
              enabled={
                titre === 'Matière' ? true
                : titre === 'Finition' ? !!matiereChoisie
                : titre === 'Épaisseur' ? !!finitionChoisie
                : titre === 'RAL' ? !!epaisseurChoisie
                : true
              }
            >
              <Picker.Item label={`Sélectionner ${titre.toLowerCase()}`} value="" />
              {(titre === 'Matière' ? matieres
                : titre === 'Finition' ? finitions
                : titre === 'Épaisseur' ? epaisseurs
                : titre === 'RAL' ? rals
                : ['Intérieur','Extérieur','Les deux']
              ).map((val, j) => (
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
        <Text style={styles.texteBoutonValider}>Valider</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <FlatList
      data={FORMES}
      keyExtractor={item => item.id}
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
  titre: { fontSize: 22, color: '#000', fontWeight: 'bold', textAlign: 'center', marginVertical: 15 },
  sousTitre: { fontSize: 16, marginTop: 15, marginBottom: 5, fontWeight: '600', color: '#333' },
  colonneWrapper: { justifyContent: 'space-between', marginBottom: 15 },
  contenuListe: { padding: 20 },
  carte: { backgroundColor: '#324D5C', borderRadius: 10, width: '48%', alignItems: 'center', padding: 12, marginBottom: 10 },
  carteSelectionnee: { backgroundColor: '#46B29D' },
  icon: { width: 40, height: 40, marginBottom: 5 },
  texteCarte: { color: '#FFF', fontSize: 14, fontWeight: '600', textAlign: 'center' },
  conteneurPicker: { backgroundColor: '#FFF', borderRadius: 8, marginBottom: 10 },
  picker: { height: 44, width: '100%' },
  boutonValider: { backgroundColor: '#EF5350', borderRadius: 10, paddingVertical: 14, alignItems: 'center', marginTop: 25 },
  texteBoutonValider: { color: '#FFF', fontSize: 16, fontWeight: '700' },
});
