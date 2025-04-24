// app/(admin)/Projects.tsx
import React, { useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, Modal, StyleSheet, TextInput } from 'react-native';
import { SearchBar, ProjectCard, FilterMenu,ProjectForm } from '../../components/admin';
import { useProjects, useUsers } from '../../hooks'
import { Colors } from '../../assets/colors';

export default function AdminProjects() {
  const { projects, createProject, updateProject, deleteProject } = useProjects();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({ status: 'all', type: 'all' });
  const [selectedProject, setSelectedProject] = useState(null);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [isDeleteModalVisible, setIsDeleteModalVisible] = useState(false);
  
  // Filtrer les projets selon la recherche et les filtres
  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filters.status === 'all' || project.status === filters.status;
    const matchesType = filters.type === 'all' || project.type_profil === filters.type;
    return matchesSearch && matchesStatus && matchesType;
  });
  
  // Actions CRUD
  const handleEdit = (project) => {
    setSelectedProject(project);
    setIsFormVisible(true);
  };
  
  const handleDelete = (project) => {
    setSelectedProject(project);
    setIsDeleteModalVisible(true);
  };
  
  const confirmDelete = async () => {
    await deleteProject(selectedProject.id);
    setIsDeleteModalVisible(false);
    setSelectedProject(null);
  };
  
  const handleSave = async (projectData) => {
    if (selectedProject) {
      await updateProject(selectedProject.id, projectData);
    } else {
      await createProject(projectData);
    }
    setIsFormVisible(false);
    setSelectedProject(null);
  };
  
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Gestion des Projets</Text>
      
      {/* Barre d'outils */}
      <View style={styles.toolbar}>
        <SearchBar 
          value={searchQuery} 
          onChangeText={setSearchQuery} 
          placeholder="Rechercher un projet..." 
        />
        <FilterMenu 
          filters={filters} 
          onChange={setFilters} 
          options={{
            status: ['all', 'en_cours', 'terminé', 'archivé'],
            type: ['all', 'Cornières', 'Pliage en U', 'Bavettes', 'Omégas']
          }}
        />
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => {
            setSelectedProject(null);
            setIsFormVisible(true);
          }}
        >
          <Text style={styles.addButtonText}>+ Nouveau Projet</Text>
        </TouchableOpacity>
      </View>
      
      {/* Liste des projets */}
      <FlatList
        data={filteredProjects}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProjectCard 
            project={item} 
            onEdit={() => handleEdit(item)}
            onDelete={() => handleDelete(item)}
            onView={() => navigation.navigate('ProjectDetails', { id: item.id })}
          />
        )}
      />
      
      {/* Modal de formulaire pour création/édition */}
      <Modal visible={isFormVisible} animationType="slide">
        <View style={styles.modalContainer}>
          <Text style={styles.modalTitle}>
            {selectedProject ? 'Modifier le Projet' : 'Créer un Nouveau Projet'}
          </Text>
          <ProjectForm 
            initialData={selectedProject} 
            onSubmit={handleSave}
            onCancel={() => {
              setIsFormVisible(false);
              setSelectedProject(null);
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
              Êtes-vous sûr de vouloir supprimer le projet "{selectedProject?.reference}" ?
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
