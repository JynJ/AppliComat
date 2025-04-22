import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Button, Alert } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as FileSystem from 'expo-file-system';
import * as Sharing from 'expo-sharing';

export default function Summary() {
  const router = useRouter();
  const { shape, dims, matiere, finition, epaisseur, ral, laquage } = useLocalSearchParams();

  const [nomCommande, setNomCommande] = useState('');

  const enregistrerCommande = async () => {
    if (!nomCommande.trim()) {
      Alert.alert('Erreur', 'Veuillez saisir un nom de commande.');
      return;
    }

    const nouvelleCommande = {
      nom: nomCommande,
      shape,
      dimensions: JSON.parse(dims as string),
      matiere,
      finition,
      epaisseur,
      ral,
      laquage,
      date: new Date().toISOString(),
    };

    const chemin = `${FileSystem.documentDirectory}historique_commandes.json`;

    try {
      const existe = await FileSystem.getInfoAsync(chemin);
      let commandes = [];

      if (existe.exists) {
        const contenu = await FileSystem.readAsStringAsync(chemin);
        commandes = JSON.parse(contenu);
      }

      commandes.push(nouvelleCommande);
      await FileSystem.writeAsStringAsync(chemin, JSON.stringify(commandes, null, 2));

      Alert.alert('Succès', 'Commande enregistrée avec succès.');
      router.push('/authenticated/Historique');
    } catch (err) {
      console.error('Erreur sauvegarde:', err);
      Alert.alert('Erreur', 'Impossible d’enregistrer la commande.');
    }
  };

  const exporterPDF = async () => {
    const contenu = `
Commande : ${nomCommande}
Forme : ${shape}
Matière : ${matiere}
Finition : ${finition}
Épaisseur : ${epaisseur}
RAL : ${ral}
Laquage : ${laquage}
Dimensions : ${JSON.stringify(JSON.parse(dims as string), null, 2)}
    `;

    const path = `${FileSystem.documentDirectory}${nomCommande || 'commande'}.txt`;

    await FileSystem.writeAsStringAsync(path, contenu);
    await Sharing.shareAsync(path);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Résumé de la commande</Text>

      <TextInput
        style={styles.input}
        placeholder="Nom de la commande"
        value={nomCommande}
        onChangeText={setNomCommande}
      />

      <View style={styles.section}>
        <Text style={styles.label}>Forme : {shape}</Text>
        <Text style={styles.label}>Matière : {matiere}</Text>
        <Text style={styles.label}>Finition : {finition}</Text>
        <Text style={styles.label}>Épaisseur : {epaisseur}</Text>
        <Text style={styles.label}>RAL : {ral}</Text>
        <Text style={styles.label}>Laquage : {laquage}</Text>
        <Text style={styles.label}>Dimensions :</Text>
        {Object.entries(JSON.parse(dims as string)).map(([k, v]) => (
          <Text key={k} style={styles.dim}>
            {k.toUpperCase()} : {v} mm
          </Text>
        ))}
      </View>

      <Button title="Enregistrer la commande" onPress={enregistrerCommande} />
      <View style={{ height: 10 }} />
      <Button title="Exporter en PDF" onPress={exporterPDF} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#24394E', padding: 16 },
  title: { fontSize: 22, fontWeight: 'bold', color: 'white', textAlign: 'center', marginBottom: 20 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
  },
  section: { marginBottom: 20 },
  label: { color: 'white', fontSize: 16, marginBottom: 5 },
  dim: { color: '#ddd', fontSize: 14, marginLeft: 10 },
});

5