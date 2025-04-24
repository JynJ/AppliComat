import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export function StatisticsWidget({ title, data, renderItem }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <View style={styles.content}>
        {data.map((item, index) => renderItem(item, index))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2A4D69',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
  },
  content: {
    flex: 1,
  },
});
