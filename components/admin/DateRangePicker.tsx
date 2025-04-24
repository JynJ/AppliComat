import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Modal } from 'react-native';
import { Calendar } from 'react-native-calendars';

export function DateRangePicker({ startDate, endDate, onChangeRange }) {
  const [isVisible, setIsVisible] = useState(false);
  const [tempStartDate, setTempStartDate] = useState(startDate);
  const [tempEndDate, setTempEndDate] = useState(endDate);
  const [selectionStep, setSelectionStep] = useState('start'); // 'start' ou 'end'

  // Formatter la date pour l'affichage
  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  // Formatter la date pour le calendrier
  const formatForCalendar = (date) => {
    return date.toISOString().split('T')[0];
  };

  // Gérer la sélection de date
  const handleDateSelect = (date) => {
    const selectedDate = new Date(date.dateString);
    
    if (selectionStep === 'start') {
      setTempStartDate(selectedDate);
      setSelectionStep('end');
    } else {
      // Vérifier que la date de fin est après la date de début
      if (selectedDate >= tempStartDate) {
        setTempEndDate(selectedDate);
        setSelectionStep('start');
      } else {
        // Si la date de fin est avant la date de début, inverser les dates
        setTempEndDate(tempStartDate);
        setTempStartDate(selectedDate);
        setSelectionStep('start');
      }
    }
  };

  // Appliquer les changements
  const applyDateRange = () => {
    onChangeRange({ start: tempStartDate, end: tempEndDate });
    setIsVisible(false);
  };

  // Préparer les marqueurs pour le calendrier
  const getMarkedDates = () => {
    const markedDates = {};
    
    if (tempStartDate && tempEndDate) {
      // Marquer la plage de dates
      const start = new Date(tempStartDate);
      const end = new Date(tempEndDate);
      
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        const dateStr = formatForCalendar(d);
        
        if (dateStr === formatForCalendar(start)) {
          markedDates[dateStr] = { 
            startingDay: true, 
            color: '#C62828', 
            textColor: 'white' 
          };
        } else if (dateStr === formatForCalendar(end)) {
          markedDates[dateStr] = { 
            endingDay: true, 
            color: '#C62828', 
            textColor: 'white' 
          };
        } else {
          markedDates[dateStr] = { 
            color: '#e57373', 
            textColor: 'white' 
          };
        }
      }
    } else if (tempStartDate) {
      // Marquer uniquement la date de début
      const dateStr = formatForCalendar(tempStartDate);
      markedDates[dateStr] = { 
        selected: true, 
        color: '#C62828', 
        textColor: 'white' 
      };
    }
    
    return markedDates;
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.dateRangeButton}
        onPress={() => setIsVisible(true)}
      >
        <Text style={styles.dateRangeText}>
          {formatDate(startDate)} - {formatDate(endDate)}
        </Text>
      </TouchableOpacity>

      <Modal
        animationType="slide"
        transparent={true}
        visible={isVisible}
        onRequestClose={() => setIsVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Sélectionnez une plage de dates
            </Text>
            
            <Text style={styles.stepIndicator}>
              {selectionStep === 'start' 
                ? 'Sélectionnez la date de début' 
                : 'Sélectionnez la date de fin'}
            </Text>
            
            <Calendar
              onDayPress={handleDateSelect}
              markedDates={getMarkedDates()}
              markingType="period"
              theme={{
                calendarBackground: '#24394E',
                textSectionTitleColor: '#FFFFFF',
                dayTextColor: '#FFFFFF',
                todayTextColor: '#C62828',
                selectedDayTextColor: '#FFFFFF',
                monthTextColor: '#FFFFFF',
                indicatorColor: '#C62828',
                textDisabledColor: '#666666',
                arrowColor: '#FFFFFF',
              }}
            />
            
            <View style={styles.dateDisplay}>
              <Text style={styles.dateLabel}>Début: {formatDate(tempStartDate)}</Text>
              <Text style={styles.dateLabel}>Fin: {formatDate(tempEndDate)}</Text>
            </View>
            
            <View style={styles.buttonContainer}>
              <TouchableOpacity 
                style={[styles.button, styles.cancelButton]}
                onPress={() => setIsVisible(false)}
              >
                <Text style={styles.buttonText}>Annuler</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.button, styles.applyButton]}
                onPress={applyDateRange}
              >
                <Text style={styles.buttonText}>Appliquer</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  dateRangeButton: {
    backgroundColor: '#2A4D69',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 8,
  },
  dateRangeText: {
    color: '#FFFFFF',
    fontSize: 14,
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContent: {
    backgroundColor: '#24394E',
    borderRadius: 10,
    padding: 20,
    width: '90%',
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 10,
    textAlign: 'center',
  },
  stepIndicator: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 10,
    textAlign: 'center',
  },
  dateDisplay: {
    marginTop: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dateLabel: {
    fontSize: 14,
    color: '#FFFFFF',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginRight: 10,
  },
  applyButton: {
    backgroundColor: '#C62828',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
