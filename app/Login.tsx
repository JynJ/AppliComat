import { View, Text, TextInput, StyleSheet } from 'react-native';
import { Link } from 'expo-router';

export default function Login() {
  return (
    <View style={[styles.container, {backgroundColor}]}>
      <Text style={styles.title}>Connexion</Text>
      
      <TextInput placeholder="Email" style={styles.input} />
      <TextInput placeholder="Mot de passe" secureTextEntry style={styles.input} />

      <Link href="./Dashboard" style={styles.link}>
        Se connecter
      </Link>

      <Link href="/" style={styles.link}>
        Retour à l'accueil
      </Link>
    </View>
  );
}

const hexColor = '24394E'
const backgroundColor=`#${hexColor}`
const styles = StyleSheet.create({

  container: {backgroundColor, flex: 1, justifyContent: 'center', paddingHorizontal: 20 },
  title: { fontSize: 24, marginBottom: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  link: { color: 'blue', marginTop: 15 },
});

