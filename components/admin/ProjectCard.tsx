import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export function ProjectCard({ project, onEdit, onDelete, onView }) {
  // Fonction pour déterminer la couleur du badge de statut
  const getStatusColor = (status) => {
    switch (status) {
      case 'en_cours': return '#3498db';
      case 'terminé': return '#2ecc71';
      case 'archivé': return '#95a5a6';
      default: return '#3498db';
    }
  };

  // Fonction pour formater le statut pour l'affichage
  const formatStatus = (status) => {
    switch (status) {
      case 'en_cours': return 'En cours';
      case 'terminé': return 'Terminé';
      case 'archivé': return 'Archivé';
      default: return status;
    }
  };

  return (
    <View style={styles.container}>
      {/* En-tête avec la référence et le statut */}
      <View style={styles.header}>
        <Text style={styles.reference}>{project.reference}</Text>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(project.status) }]}>
          <Text style={styles.statusText}>{formatStatus(project.status)}</Text>
        </View>
      </View>

      {/* Détails du projet */}
      <View style={styles.detailsContainer}>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Type:</Text>
          <Text style={styles.detailValue}>{project.type_profil}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Matière:</Text>
          <Text style={styles.detailValue}>{project.matiere}</Text>
        </View>
        <View style={styles.detailItem}>
          <Text style={styles.detailLabel}>Date:</Text>
          <Text style={styles.detailValue}>
            {new Date(project.date_creation).toLocaleDateString()}
          </Text>
        </View>
      </View>

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity style={styles.actionButton} onPress={onView}>
          {/* <Image source={require('../../assets/images/eye.png')} style={styles.actionIcon} /> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onEdit}>
          {/* <Image source={require('../../assets/images/edit.png')} style={styles.actionIcon} /> */}
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onDelete}>
          {/* <Image source={require('../../assets/images/trash.png')} style={styles.actionIcon} /> */}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2A4D69',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  reference: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  detailsContainer: {
    marginBottom: 15,
  },
  detailItem: {
    flexDirection: 'row',
    marginBottom: 5,
  },
  detailLabel: {
    fontSize: 14,
    color: '#AAAAAA',
    width: 70,
  },
  detailValue: {
    fontSize: 14,
    color: '#FFFFFF',
    flex: 1,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },
  actionIcon: {
    width: 16,
    height: 16,
    tintColor: '#FFFFFF',
  },
});
