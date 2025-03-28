import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import Svg, { Path, Text as SvgText } from 'react-native-svg';

type ShapeName = 'Plaque' | 'Cornière Face vue ext' | 'Pliage en U Face vue ext';

interface Field {
  key: string;
  label: string;
}

interface Dimensions {
  c1?: string;
  c2?: string;
  c3?: string;
}

const getFieldsForShape = (shape: ShapeName): Field[] => {
  switch (shape) {
    case 'Plaque':
      return [{ key: 'c1', label: 'Longueur (mm)' }];
    case 'Cornière Face vue ext':
      return [
        { key: 'c1', label: 'Longueur Horizontale (mm)' },
        { key: 'c2', label: 'Longueur Verticale (mm)' },
      ];
    case 'Pliage en U Face vue ext':
      return [
        { key: 'c1', label: 'Côté Gauche (mm)' },
        { key: 'c2', label: 'Base Horizontale (mm)' },
        { key: 'c3', label: 'Côté Droit (mm)' },
      ];
    default:
      return [];
  }
};

const defaultDimensions = (shape: ShapeName): Dimensions => {
  switch (shape) {
    case 'Plaque':
      return { c1: '120' };
    case 'Cornière Face vue ext':
      return { c1: '100', c2: '60' };
    case 'Pliage en U Face vue ext':
      return { c1: '80', c2: '120', c3: '80' };
    default:
      return {};
  }
};

export default function PliageDessin() {
  const { shape } = useLocalSearchParams();
  const shapeName = shape as ShapeName;

  const fields = getFieldsForShape(shapeName);
  const initialDims = defaultDimensions(shapeName);
  const [dims, setDims] = useState<Dimensions>(initialDims);

  const handleChange = (key: string, value: string) => {
    setDims({ ...dims, [key]: value });
  };

  const { pathD, segments } = (() => {
    const scale = 0.5;
    const startX = 50;
    const startY = 150;

    const val = (key: string) => parseFloat(dims[key as keyof Dimensions] ?? '0') * scale;

    switch (shapeName) {
      case 'Plaque': {
        const L = val('c1');
        return {
          pathD: `M${startX},${startY} H${startX + L}`,
          segments: [{ length: L / scale, x: startX + L / 2, y: startY - 10 }],
        };
      }
      case 'Cornière Face vue ext': {
        const Lh = val('c1');
        const Lv = val('c2');
        return {
          pathD: `M${startX},${startY} H${startX + Lh} V${startY + Lv}`,
          segments: [
            { length: Lh / scale, x: startX + Lh / 2, y: startY - 10 },
            { length: Lv / scale, x: startX + Lh + 20, y: startY + Lv / 2 },
          ],
        };
      }
      case 'Pliage en U Face vue ext': {
        const G = val('c1');
        const B = val('c2');
        const D = val('c3');
        return {
          pathD: `
            M${startX},${startY}
            V${startY - G}
            H${startX + B}
            V${startY}
          `,
          segments: [
            { length: G / scale, x: startX - 15, y: startY - G / 2 },
            { length: B / scale, x: startX + B / 2, y: startY - G - 15 },
            { length: D / scale, x: startX + B + 15, y: startY - D / 2 },
          ],
        };
      }
      default:
        return { pathD: '', segments: [] };
    }
  })();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{shapeName}</Text>

      <ScrollView style={styles.form}>
        {fields.map((field) => (
          <View key={field.key} style={styles.inputGroup}>
            <Text style={styles.label}>{field.label}</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={dims[field.key as keyof Dimensions] ?? ''}
             onChangeText={(val) => handleChange(field.key, val)}
              placeholder="0"
            />

          </View>
        ))}
      </ScrollView>

      <View style={styles.svgContainer}>
        <Svg width="100%" height="100%" viewBox="0 0 300 300">
          <Path d={pathD} stroke="#fff" strokeWidth={3} fill="none" />
          {segments.map((seg, i) => (
            <SvgText key={i} x={seg.x} y={seg.y - 5} fill="yellow" fontSize="12" textAnchor="middle">
              {seg.length} mm
            </SvgText>
          ))}
        </Svg>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#24394E', padding: 20 },
  title: { fontSize: 18, color: '#fff', marginBottom: 10, textAlign: 'center', fontWeight: '600' },
  form: { backgroundColor: '#324D5C', borderRadius: 8, padding: 10, marginBottom: 10 },
  inputGroup: { marginBottom: 12 },
  label: { color: '#fff', marginBottom: 4 },
  input: { backgroundColor: '#fff', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 4, fontSize: 16 },
  svgContainer: { flex: 1, marginTop: 10, borderRadius: 8, overflow: 'hidden', backgroundColor: '#2A2A2A' },
});
