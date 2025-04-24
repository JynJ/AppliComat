import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';

export function StatusCard({ title, count, trend, icon }) {
  // Déterminer la couleur de tendance
  const trendColor = trend > 0 ? '#4CAF50' : (trend < 0 ? '#F44336' : '#FFFFFF');
  
  // Icônes
  // const getIconSource = (iconName) => {
  //   const icons = {
  //     'folder-open': require('../../assets/images/folder.png'),
  //     'users': require('../../assets/images/users.png'),
  //     'check-circle': require('../../assets/images/check.png'),
  //   };
  //   return icons[iconName] || icons['folder-open'];
  // };

  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        {/* <Image source={getIconSource(icon)} style={styles.icon} /> */}
      </View>
      
      <View style={styles.contentContainer}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.count}>{count}</Text>
        
        {trend !== undefined && (
          <View style={styles.trendContainer}>
            <Text style={[styles.trendText, { color: trendColor }]}>
              {trend > 0 ? `+${trend}%` : `${trend}%`}
            </Text>
            <Text style={styles.periodText}>vs mois précédent</Text>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#2A4D69',
    borderRadius: 10,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    flex: 1,
    marginHorizontal: 5,
    minHeight: 100,
  },
  iconContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 50,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  icon: {
    width: 24,
    height: 24,
    tintColor: '#FFFFFF',
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: 14,
    color: '#AAAAAA',
    marginBottom: 5,
  },
  count: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 5,
  },
  trendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  trendText: {
    fontSize: 12,
    fontWeight: 'bold',
    marginRight: 5,
  },
  periodText: {
    fontSize: 10,
    color: '#AAAAAA',
  },
});
