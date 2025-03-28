// app/authenticated/PliageDessin.tsx
import React, { useContext, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Path, Line } from 'react-native-svg';
import AsyncStorage from '@react-native-async-storage/async-storage';
// Correction du chemin d'import du contexte (à adapter selon votre arborescence)
import { ProjectContext } from './context/ProjectContext';

interface ProjectData {
  profileType: string;
  [key: string]: any;
}

export default function PliageDessin() {
  const router = useRouter();
  const { projectData, setProjectData } = useContext(ProjectContext) as { 
    projectData: ProjectData, 
    setProjectData: (data: ProjectData) => void 
  };

  // Configuration des champs selon le type de pliage
  const getFieldsConfig = () => {
    switch (projectData.profileType) {
      case 'Cornières':
        return [
          { key: 'largeur1', label: 'Largeur 1 (mm)', type: 'numeric' },
          { key: 'largeur2', label: 'Largeur 2 (mm)', type: 'numeric' },
          { key: 'angle1', label: 'Angle (°)', type: 'numeric', defaultValue: '90' }
        ];
      case 'Pliage en U':
        return [
          { key: 'largeur1', label: 'Côté 1 (mm)', type: 'numeric' },
          { key: 'largeur2', label: 'Base (mm)', type: 'numeric' },
          { key: 'largeur3', label: 'Côté 2 (mm)', type: 'numeric' },
          { key: 'angle1', label: 'Angle 1 (°)', type: 'numeric', defaultValue: '90' },
          { key: 'angle2', label: 'Angle 2 (°)', type: 'numeric', defaultValue: '90' }
        ];
      case 'Bavettes':
        return [
          { key: 'largeur1', label: 'Largeur (mm)', type: 'numeric' },
          { key: 'hauteur1', label: 'Hauteur (mm)', type: 'numeric' },
          { key: 'angle1', label: 'Angle (°)', type: 'numeric', defaultValue: '90' }
        ];
      case 'Omégas':
        return [
          { key: 'largeur1', label: 'Largeur 1 (mm)', type: 'numeric' },
          { key: 'largeur2', label: 'Largeur 2 (mm)', type: 'numeric' },
          { key: 'largeur3', label: 'Largeur 3 (mm)', type: 'numeric' },
          { key: 'hauteur1', label: 'Hauteur 1 (mm)', type: 'numeric' },
          { key: 'hauteur2', label: 'Hauteur 2 (mm)', type: 'numeric' }
        ];
      default:
        return [];
    }
  };

  const fields = getFieldsConfig();

  // Initialisation des valeurs par défaut
  useEffect(() => {
    const defaultValues: { [key: string]: any } = {};
    fields.forEach(field => {
      if (field.defaultValue && !projectData[field.key]) {
        defaultValues[field.key] = field.defaultValue;
      }
    });
    if (Object.keys(defaultValues).length > 0) {
      setProjectData({ ...projectData, ...defaultValues });
    }
  }, []);

  // Fonction de génération du chemin SVG en fonction du type de pliage
  const generateSvgPath = () => {
    const { profileType } = projectData;
    const parseValue = (val: string | undefined): number => (val ? parseFloat(val) : 0);
    const scale = 0.5; // Ajustement de l'échelle
    let startX = 50;
    let startY = 150;

    switch (profileType) {
      case 'Cornières': {
        const l1 = parseValue(projectData.largeur1) * scale;
        const l2 = parseValue(projectData.largeur2) * scale;
        const angle = parseValue(projectData.angle1);
        const radians = (angle * Math.PI) / 180;
        const endX = startX + l1 + l2 * Math.cos(radians - Math.PI / 2);
        const endY = startY - l2 * Math.sin(radians - Math.PI / 2);
        return `M ${startX},${startY} h ${l1} L ${startX + l1},${startY} L ${endX},${endY}`;
      }
      case 'Pliage en U': {
        const largeur1 = parseValue(projectData.largeur1) * scale;
        const largeur2 = parseValue(projectData.largeur2) * scale;
        const largeur3 = parseValue(projectData.largeur3) * scale;
        const angle1 = parseValue(projectData.angle1);
        const angle2 = parseValue(projectData.angle2);
        const rad1 = ((90 - angle1) * Math.PI) / 180;
        const rad2 = ((90 - angle2) * Math.PI) / 180;
        const point1X = startX;
        const point1Y = startY;
        const point2X = point1X + largeur1 * Math.cos(rad1);
        const point2Y = point1Y - largeur1 * Math.sin(rad1);
        const point3X = point2X + largeur2;
        const point3Y = point2Y;
        const point4X = point3X + largeur3 * Math.cos(rad2);
        const point4Y = point3Y - largeur3 * Math.sin(rad2);
        return `M ${point1X},${point1Y} L ${point2X},${point2Y} L ${point3X},${point3Y} L ${point4X},${point4Y}`;
      }
      // Vous pouvez ajouter d'autres cas pour les types 'Bavettes', 'Omégas', etc.
      default:
        return "";
    }
  };

  // Gestion de la validation finale du projet
  const handleSubmit = async () => {
    // Vérification que tous les champs sont remplis correctement
    const isValid = fields.every(field =>
      projectData[field.key] && !isNaN(parseFloat(projectData[field.key]))
    );

    if (!isValid) {
      Alert.alert('Erreur', 'Veuillez remplir correctement tous les champs');
      return;
    }

    try {
      // Récupération des projets existants
      const existingProjectsJSON = await AsyncStorage.getItem('projects_in_progress');
      const existingProjects = existingProjectsJSON ? JSON.parse(existingProjectsJSON) : [];

      // Création du nouveau projet avec un ID unique et la date de création
      const newProject = {
        ...projectData,
        id: Date.now().toString(),
        status: 'en_cours',
        dateCreation: new Date().toISOString()
      };

      // Sauvegarde dans AsyncStorage
      await AsyncStorage.setItem('projects_in_progress', JSON.stringify([...existingProjects, newProject]));

      // Simuler l'envoi du rapport PDF à l'assistante (admin)
      console.log('Envoi du rapport PDF à l\'assistante admin...');

      Alert.alert('Succès', 'Projet enregistré avec succès');
      router.push('/authenticated/Dashboard');
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
      Alert.alert('Erreur', 'Erreur lors de la sauvegarde du projet');
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logoText}>COMAT DIGITAL PLAN</Text>
      </View>
      <Text style={styles.title}>Dessin du {projectData.profileType}</Text>
      <View style={styles.contentContainer}>
        {/* Formulaire de saisie des dimensions */}
        <View style={styles.formContainer}>
          <ScrollView>
            {fields.map(field => (
              <View key={field.key} style={styles.inputGroup}>
                <Text style={styles.label}>{field.label}</Text>
                <TextInput
                  style={styles.input}
                  keyboardType="numeric"
                  value={projectData[field.key]}
                  onChangeText={(value) => setProjectData({ ...projectData, [field.key]: value })}
                  placeholder="0"
                  placeholderTextColor="#AAA"
                />
              </View>
            ))}
          </ScrollView>
        </View>
        {/* Visualisation 2D du pliage */}
        <View style={styles.canvasContainer}>
          <Svg width="100%" height="100%" viewBox="0 0 300 300">
            {/* Grille de référence */}
            {Array.from({ length: 15 }).map((_, i) => (
              <Line
                key={`gridH-${i}`}
                x1="0"
                y1={i * 20}
                x2="300"
                y2={i * 20}
                stroke="#2A4D69"
                strokeWidth="0.5"
              />
            ))}
            {Array.from({ length: 15 }).map((_, i) => (
              <Line
                key={`gridV-${i}`}
                x1={i * 20}
                y1="0"
                x2={i * 20}
                y2="300"
                stroke="#2A4D69"
                strokeWidth="0.5"
              />
            ))}
            {/* Chemin du dessin du pliage */}
            <Path d={generateSvgPath()} stroke="#FFFFFF" strokeWidth="3" fill="none" />
          </Svg>
        </View>
      </View>
      {/* Bouton final de validation du projet */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Valider le projet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#24394E',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },
  logoText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 22,
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 15,
    fontWeight: 'bold',
  },
  contentContainer: {
    flex: 1,
    flexDirection: 'row',
  },
  formContainer: {
    flex: 1,
    marginRight: 10,
  },
  canvasContainer: {
    flex: 1,
    backgroundColor: '#1A2A3A',
    borderRadius: 8,
  },
  inputGroup: {
    marginBottom: 12,
  },
  label: {
    color: '#FFFFFF',
    marginBottom: 5,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#000000',
  },
  button: {
    backgroundColor: '#C62828',
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
