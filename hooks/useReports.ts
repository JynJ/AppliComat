// hooks/useReports.ts
import { useState } from 'react';

export type DateRange = {
  start: Date;
  end: Date;
};

export type ReportType = 'projects' | 'projectTypes' | 'userActivity' | 'monthlyPerformance';

export function useReports() {
  // Si tu veux garder loading, ne le gère pas dans generateReport
  const [loading, setLoading] = useState(false);

  // Fonction pure : ne fait que retourner des données
  const generateReport = (reportType: ReportType, dateRange: DateRange) => {
    let reportData = {
      title: '',
      data: [],
      columns: [],
      tableData: []
    };

    switch (reportType) {
      case 'projects':
        reportData = {
          title: 'Projets par statut',
          data: [
            { name: 'En cours', value: 3, color: '#3498db', legendFontColor: '#FFFFFF', legendFontSize: 12 },
            { name: 'Terminé', value: 1, color: '#2ecc71', legendFontColor: '#FFFFFF', legendFontSize: 12 },
            { name: 'Archivé', value: 1, color: '#95a5a6', legendFontColor: '#FFFFFF', legendFontSize: 12 }
          ],
          columns: ['Statut', 'Nombre', 'Pourcentage'],
          tableData: [
            { status: 'En cours', count: 3, percentage: '60%' },
            { status: 'Terminé', count: 1, percentage: '20%' },
            { status: 'Archivé', count: 1, percentage: '20%' }
          ]
        };
        break;
      // autres cas...
    }
    return reportData;
  };

  // Fonction pour exporter au format CSV
  const exportToCSV = () => {
    // À implémenter
  };

  return {
    generateReport,
    exportToCSV,
    loading
  };
}
