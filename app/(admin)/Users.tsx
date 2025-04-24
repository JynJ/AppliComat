// app/(admin)/Users.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { SearchBar, UserCard, RoleSelector } from '../../components/admin';
import { useProjects, useUsers, UserForm } from '../../hooks'
import { Colors } from '../../assets/colors';

export default function AdminUsers() {
  const { users, createUser, updateUser, deleteUser } = useUsers();
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [selectedUser, setSelectedUser] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  
  // Filtrer les utilisateurs selon la recherche et le filtre de rôle
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.nom.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });
  
  // Actions CRUD
  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsFormVisible(true);
  };
  
  const handleDelete = (user) => {
    setSelectedUser(user);
    setIsDeleteModalVisible(true);
  };
  
  const confirmDelete = async () => {
    await deleteUser(selectedUser.id);
    setIsDeleteModalVisible(false);
    setSelectedUser(null);
  };
  
  const handleSave = async (userData) => {
    if (selectedUser) {
      await updateUser(selectedUser.id, userData);
    } else {
      await createUser(userData);
    }
    setIsFormVisible(false);
    setSelectedUser(null);
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gestion des Utilisateurs</Text>
      
      {/* Barre d'outils */}
      <View style={styles.toolbar}>
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder="Rechercher un utilisateur..." 
        />
        <RoleSelector 
          value={roleFilter} 
          onChange={setRoleFilter} 
          options={['all', 'admin', 'standard']}
        />
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            setSelectedUser(null);
            setIsFormVisible(true);
          }}
        >
          <Text style={styles.addButtonText}>+ Nouvel Utilisateur</Text>
        </TouchableOpacity>
      </View>
      
      {/* Liste des utilisateurs */}
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <UserCard 
            user={item} 
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item)}
            onRoleChange={(newRole) => {
              updateUser(item.id, { ...item, role: newRole });
            }}
          />
        )}
      />
      
      {/* Modal de formulaire pour création/édition */}
      <Modal visible={isFormVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {selectedUser ? 'Modifier l\'Utilisateur' : 'Créer un Nouvel Utilisateur'}
          </Text>
          <UserForm 
            initialData={selectedUser} 
            onSubmit={handleSave}
            onCancel={() => {
              setIsFormVisible(false);
              setSelectedUser(null);
            }}
          />
        </View>
      </Modal>
      
      {/* Modal de confirmation de suppression */}
      <Modal visible={isDeleteModalVisible} transparent animationType="fade">
        <View style={styles.confirmModalContainer}>
          <View style={styles.confirmModal}>
            <Text style={styles.confirmTitle}>Confirmer la suppression</Text>
            <Text style={styles.confirmText}>
              Êtes-vous sûr de vouloir supprimer l'utilisateur "{selectedUser?.nom}" ?
              Cette action est irréversible.
            </Text>
            <View style={styles.confirmButtons}>
              <TouchableOpacity 
                style={[styles.confirmButton, styles.cancelButton]}
                onPress={() => setIsDeleteModalVisible(false)}
              >
                <Text style={styles.confirmButtonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.confirmButton, styles.deleteButton]}
                onPress={confirmDelete}
              >
                <Text style={styles.confirmButtonText}>Supprimer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
// Styles inchangés
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.primaryBackground,
    padding: 20,
  },
  header: {
    fontSize: 25,
    color: Colors.white,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  card: {
    backgroundColor: Colors.blue,
    borderRadius: 10,
    padding: 15,
    margin: 5,
    flex: 1,
  },
  cardTitle: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  activityItem: {
    marginBottom: 10,
  },
  activityText: {
    color: Colors.white,
    fontSize: 15,
  },
  activityTime: {
    color: Colors.white,
    fontSize: 12,
    opacity: 0.7,
  },
});
