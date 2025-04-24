import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Image } from 'react-native';

export function SearchBar({ value, onChangeText, placeholder }) {
  return (
    <View style={styles.container}>
      <Image 
        // source={require('../../assets/images/search.png')} 
        style={styles.searchIcon} 
      />
      <TextInput
        style={styles.input}
        placeholder={placeholder || "Rechercher..."}
        placeholderTextColor="#AAAAAA"
        value={value}
        onChangeText={onChangeText}
      />
      {value ? (
        <TouchableOpacity onPress={() => onChangeText('')}>
          <Image 
            // source={require('../../assets/images/close.png')} 
            style={styles.clearIcon} 
          />
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A4D69',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
    marginBottom: 15,
    flex: 1,
    marginRight: 10,
  },
  searchIcon: {
    width: 20,
    height: 20,
    tintColor: '#AAAAAA',
    marginRight: 10,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
    paddingVertical: 8,
  },
  clearIcon: {
    width: 16,
    height: 16,
    tintColor: '#AAAAAA',
  },
});
