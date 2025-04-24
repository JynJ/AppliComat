import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export function RoleSelector({ value, onChange, options }) {
  // Fonction pour formater les options de rôle
  const formatRole = (role) => {
    if (role === 'all') return 'Tous';
    if (role === 'admin') return 'Admin';
    if (role === 'standard') return 'Standard';
    return role;
  };

  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option}
          style={[
            styles.option,
            value === option && styles.optionActive
          ]}
          onPress={() => onChange(option)}
        >
          <Text style={[
            styles.optionText,
            value === option && styles.optionTextActive
          ]}>
            {formatRole(option)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 15,
  },
  option: {
    backgroundColor: '#2A4D69',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  optionActive: {
    backgroundColor: '#C62828',
  },
  optionText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  optionTextActive: {
    fontWeight: 'bold',
  },
});
