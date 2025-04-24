import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';

export function UserCard({ user, onEdit, onDelete, onRoleChange }) {
  const [showRoleOptions, setShowRoleOptions] = useState(false);

  // Fonction pour obtenir la couleur du badge de rôle
  const getRoleBadgeColor = (role) => {
    return role === 'admin' ? '#C62828' : '#3498db';
  };

  // Fonction pour formater le rôle pour l'affichage
  const formatRole = (role) => {
    return role === 'admin' ? 'Administrateur' : 'Utilisateur';
  };

  return (
    <View style={styles.container}>
      {/* En-tête avec nom et rôle */}
      <View style={styles.header}>
        <View style={styles.userInfo}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarText}>{user.nom.charAt(0)}</Text>
          </View>
          <View>
            <Text style={styles.userName}>{user.nom}</Text>
            <Text style={styles.userEmail}>{user.email}</Text>
          </View>
        </View>
        <TouchableOpacity 
          style={[styles.roleBadge, { backgroundColor: getRoleBadgeColor(user.role) }]}
          onPress={() => setShowRoleOptions(!showRoleOptions)}
        >
          <Text style={styles.roleText}>{formatRole(user.role)}</Text>
        </TouchableOpacity>
      </View>

      {/* Options de rôle (affichées conditionnellement) */}
      {showRoleOptions && (
        <View style={styles.roleOptionsContainer}>
          <TouchableOpacity 
            style={[styles.roleOption, user.role === 'admin' && styles.roleOptionActive]} 
            onPress={() => {
              onRoleChange('admin');
              setShowRoleOptions(false);
            }}
          >
            <Text style={styles.roleOptionText}>Administrateur</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.roleOption, user.role === 'standard' && styles.roleOptionActive]} 
            onPress={() => {
              onRoleChange('standard');
              setShowRoleOptions(false);
            }}
          >
            <Text style={styles.roleOptionText}>Utilisateur</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsContainer}>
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
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#C62828',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  userEmail: {
    fontSize: 12,
    color: '#AAAAAA',
  },
  roleBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  roleText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  roleOptionsContainer: {
    marginTop: 10,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
    borderRadius: 8,
    padding: 8,
  },
  roleOption: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 5,
    marginBottom: 5,
  },
  roleOptionActive: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  roleOptionText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 15,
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
