import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Historique() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historique</Text>
      {/* Ajoutez ici votre contenu (exemple : liste des actions passées) */}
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
