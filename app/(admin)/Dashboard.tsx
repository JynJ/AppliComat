import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { Card, StatusCard, StatisticsWidget } from '../../components/admin';
import { useUsers } from '../../hooks';
import { useProjects } from '../../hooks/useProjects';
import { Colors } from '../../assets/colors';

export default function AdminDashboard() {
  const { projects, stats } = useProjects();
  const { users } = useUsers();

  // Valeurs par défaut pour éviter les erreurs si stats est vide ou mal formaté
  const safeStats = {
    activeProjects: stats?.activeProjects ?? 0,
    completedProjects: stats?.completedProjects ?? 0,
    projectTrend: stats?.projectTrend ?? 0,
    userTrend: stats?.userTrend ?? 0,
    // Correction ici : on s'assure que labels ET datasets sont toujours présents et bien structurés
    projectsOverTime:
      stats?.projectsOverTime &&
      Array.isArray(stats.projectsOverTime.labels) &&
      Array.isArray(stats.projectsOverTime.datasets) &&
      stats.projectsOverTime.datasets[0]?.data
        ? stats.projectsOverTime
        : {
            labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin'],
            datasets: [{ data: [0, 0, 0, 0, 0, 0] }],
          },
    // Correction ici : PieChart attend un tableau d'objets avec des nombres
    projectTypeDistribution: Array.isArray(stats?.projectTypeDistribution)
      ? stats.projectTypeDistribution.filter(
          (d) => typeof d.count === 'number' && d.count >= 0
        )
      : [
          // Valeur par défaut pour éviter l'erreur
          {
            name: 'Aucun',
            count: 1,
            color: '#C62828',
            legendFontColor: Colors.white,
            legendFontSize: 12,
          },
        ],
    recentActivity: Array.isArray(stats?.recentActivity)
      ? stats.recentActivity
      : [],
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Tableau de Bord Administrateur</Text>
      
      {/* Cartes de statistiques */}
      <View style={styles.statsContainer}>
        <StatusCard 
          title="Projets Actifs" 
          count={safeStats.activeProjects} 
          trend={safeStats.projectTrend} 
          icon="folder-open" 
        />
        <StatusCard 
          title="Utilisateurs" 
          count={users?.length ?? 0} 
          trend={safeStats.userTrend} 
          icon="users" 
        />
        <StatusCard 
          title="Projets Terminés" 
          count={safeStats.completedProjects}
          trend={safeStats.projectTrend}  
          icon="check-circle" 
        />
      </View>
      
      {/* Graphiques de tendances */}
      <Card title="Nouveaux Projets (30 derniers jours)">
        {/* 
          ERREUR COURANTE :
          Si safeStats.projectsOverTime n'a pas de datasets[0].data, le LineChart plante.
          On a corrigé plus haut avec une valeur par défaut sûre.
        */}
        <LineChart 
          data={safeStats.projectsOverTime}
          width={350}
          height={220}
          chartConfig={{
            backgroundColor: '#24394E',
            backgroundGradientFrom: '#24394E',
            backgroundGradientTo: '#2A4D69',
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          }}
        />
      </Card>
      
      {/* Distribution des types de projets */}
      <Card title="Types de Pliage">
        {/* 
          ERREUR COURANTE :
          PieChart plante si data est vide ou mal formaté.
          On filtre plus haut pour ne garder que les objets valides.
        */}
        <PieChart 
          data={safeStats.projectTypeDistribution}
          width={350}
          height={220}
          chartConfig={{
            color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
          }}
          accessor="count"
          backgroundColor="transparent"
        />
      </Card>
      
      {/* Activité récente */}
      <Card title="Activité Récente">
        {safeStats.recentActivity.length === 0 ? (
          <Text style={{ color: Colors.white, textAlign: 'center' }}>Aucune activité récente</Text>
        ) : (
          safeStats.recentActivity.map((activity, index) => (
            <View key={index} style={styles.activityItem}>
              <Text style={styles.activityText}>{activity.description}</Text>
              <Text style={styles.activityTime}>{activity.time}</Text>
            </View>
          ))
        )}
      </Card>
    </ScrollView>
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
