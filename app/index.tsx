import { View, Text, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Accueil() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenue sur Comat Digital Plan</Text>
      
      <Link href="./Login" style={styles.link}>
        Se connecter
      </Link>

      <Link href="./Dashboard" style={styles.link}>
        Accéder au Dashboard
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 20, marginBottom: 20 },
  link: { color: 'blue', marginVertical: 10 },
});
