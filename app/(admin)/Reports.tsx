// app/(admin)/Reports.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { BarChart, LineChart, PieChart } from 'react-native-chart-kit';
import { DateRangePicker } from '../../components/admin';
import { useReports } from '../../hooks/useReports';
import { Colors } from '../../assets/colors';

export default function AdminReports() {
  const [reportType, setReportType] = useState('projects');
  const [dateRange, setDateRange] = useState({ start: new Date(Date.now() - 30*24*60*60*1000), end: new Date() });
  const { generateReport } = useReports();
  
  const reportData = generateReport(reportType, dateRange);
  
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Rapports et Analyse</Text>
      
      {/* Filtres de rapport */}
      <View style={styles.filters}>
        <Picker
          selectedValue={reportType}
          onValueChange={(value) => setReportType(value)}
          style={styles.picker}
        >
          <Picker.Item label="Projets par statut" value="projects" />
          <Picker.Item label="Projets par type" value="projectTypes" />
          <Picker.Item label="Activité utilisateurs" value="userActivity" />
          <Picker.Item label="Performance par mois" value="monthlyPerformance" />
        </Picker>
        
        <DateRangePicker
          startDate={dateRange.start}
          endDate={dateRange.end}
          onChangeRange={setDateRange}
        />
        
        <TouchableOpacity style={styles.exportButton}>
          <Text style={styles.exportButtonText}>Exporter en CSV</Text>
        </TouchableOpacity>
      </View>
      
      {/* Visualisation du rapport */}
      <View style={styles.chartContainer}>
        <Text style={styles.chartTitle}>{reportData.title}</Text>
        
        {reportType === 'projects' && (
          <PieChart
            data={reportData.data}
            width={350}
            height={220}
            chartConfig={{
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
            accessor="value"
            backgroundColor="transparent"
            paddingLeft="15"
          />
        )}
        
        {reportType === 'projectTypes' && (
          <BarChart
            data={reportData}
            width={350}
            height={220}
            chartConfig={{
              backgroundColor: '#24394E',
              backgroundGradientFrom: '#24394E',
              backgroundGradientTo: '#2A4D69',
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
          />
        )}
        
        {reportType === 'userActivity' && (
          <LineChart
            data={reportData}
            width={350}
            height={220}
            chartConfig={{
              backgroundColor: '#24394E',
              backgroundGradientFrom: '#24394E',
              backgroundGradientTo: '#2A4D69',
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
          />
        )}
        
        {reportType === 'monthlyPerformance' && (
          <BarChart
            data={reportData}
            width={350}
            height={220}
            chartConfig={{
              backgroundColor: '#24394E',
              backgroundGradientFrom: '#24394E',
              backgroundGradientTo: '#2A4D69',
              color: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            }}
            verticalLabelRotation={30}
          />
        )}
      </View>
      
      {/* Tableau de données */}
      <View style={styles.tableContainer}>
        <Text style={styles.tableTitle}>Données détaillées</Text>
        <View style={styles.tableHeader}>
          {reportData.columns.map((column, index) => (
            <Text key={index} style={styles.headerCell}>{column}</Text>
          ))}
        </View>
        
        {reportData.tableData.map((row, rowIndex) => (
          <View key={rowIndex} style={styles.tableRow}>
            {Object.values(row).map((cell, cellIndex) => (
              <Text key={cellIndex} style={styles.cell}>{cell}</Text>
            ))}
          </View>
        ))}
      </View>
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
