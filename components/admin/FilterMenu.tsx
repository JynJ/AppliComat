import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal, Image } from 'react-native';

export function FilterMenu({ filters, onChange, options }) {
  const [modalVisible, setModalVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState(null);

  const handleFilterChange = (filterType, value) => {
    const newFilters = { ...filters, [filterType]: value };
    onChange(newFilters);
    setModalVisible(false);
  };

  const getFilterDisplayValue = (filterType, value) => {
    if (value === 'all') return 'Tous';
    return value;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.filterButton}
        onPress={() => setModalVisible(true)}
      >
        <Image 
          // source={require('../../assets/images/filter.png')} 
          style={styles.filterIcon} 
        />
        <Text style={styles.filterText}>Filtres</Text>
      </TouchableOpacity>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Filtres</Text>
            
            {Object.keys(options).map((filterType) => (
              <View key={filterType} style={styles.filterSection}>
                <Text style={styles.filterTypeTitle}>
                  {filterType === 'status' ? 'Statut' : 
                   filterType === 'type' ? 'Type de Profil' : filterType}
                </Text>
                <View style={styles.filterOptions}>
                  {options[filterType].map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.filterOption,
                        filters[filterType] === option ? styles.filterOptionActive : {}
                      ]}
                      onPress={() => handleFilterChange(filterType, option)}
                    >
                      <Text style={[
                        styles.filterOptionText,
                        filters[filterType] === option ? styles.filterOptionTextActive : {}
                      ]}>
                        {getFilterDisplayValue(filterType, option)}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ))}
            
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.closeButtonText}>Fermer</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2A4D69',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  filterIcon: {
    width: 18,
    height: 18,
    tintColor: '#FFFFFF',
    marginRight: 8,
  },
  filterText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#24394E',
    borderRadius: 10,
    padding: 20,
    width: '80%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 15,
    textAlign: 'center',
  },
  filterSection: {
    marginBottom: 15,
  },
  filterTypeTitle: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 8,
  },
  filterOptions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  filterOption: {
    backgroundColor: '#2A4D69',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
  },
  filterOptionActive: {
    backgroundColor: '#C62828',
  },
  filterOptionText: {
    color: '#FFFFFF',
    fontSize: 12,
  },
  filterOptionTextActive: {
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#C62828',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  closeButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
