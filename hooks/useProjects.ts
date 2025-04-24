// hooks/useProjects.ts
import { useState, useEffect } from 'react';

// Type définitions
export type Project = {
  id: string;
  reference: string;
  status: 'en_cours' | 'terminé' | 'archivé';
  type_profil: string;
  matiere: string;
  date_creation: string;
  // Autres propriétés selon votre modèle de données
};

export type ProjectStats = {
  activeProjects: number;
  completedProjects: number;
  projectTrend: number;
  userTrend: number;
  projectsOverTime: {
    labels: string[];
    datasets: {
      data: number[];
    }[];
  };
  projectTypeDistribution: {
    name: string;
    count: number;
    color: string;
    legendFontColor: string;
    legendFontSize: number;
  }[];
  recentActivity: {
    description: string;
    time: string;
  }[];
};

export function useProjects() {
  // Données fictives pour l’exemple
  const [projects, setProjects] = useState([
    {
      id: '1',
      reference: 'PROJ-001',
      status: 'en_cours',
      type_profil: 'Cornières',
      matiere: 'Acier',
      date_creation: '2024-04-20T12:00:00Z',
    },
    {
      id: '2',
      reference: 'PROJ-002',
      status: 'terminé',
      type_profil: 'Pliage en U',
      matiere: 'Aluminium',
      date_creation: '2024-04-21T14:00:00Z',
    },
  ]);

  // Statistiques fictives
  const stats = {
    activeProjects: 1,
    completedProjects: 1,
    projectTrend: 0,
    userTrend: 0,
    projectsOverTime: { labels: [], datasets: [] },
    projectTypeDistribution: [],
    recentActivity: [],
  };

  // Toujours retourner un objet avec projects et stats
  return { projects, stats };
}