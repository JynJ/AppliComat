import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function NouveauProjet() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nouveau Projet</Text>
      
      <TextInput placeholder="Nom du projet" style={styles.input} />
      <TextInput placeholder="Client" style={styles.input} />
      <TextInput placeholder="Matière" style={styles.input} />

      <Link href="./Dashboard" style={styles.link}>
        Valider le projet
      </Link>

      <Link href="./Dashboard" style={styles.link}>
        Annuler
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  link: { color: 'blue', marginTop: 15 },
});
