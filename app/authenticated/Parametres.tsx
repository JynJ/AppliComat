import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Parametres() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Paramètres</Text>
      {/* Ajoutez ici votre contenu (exemple : formulaire pour modifier les paramètres) */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#24394E',
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
