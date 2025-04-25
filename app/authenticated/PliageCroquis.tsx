// app/authenticated/PliageCroquis.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import Svg, { Line, Text as SvgText } from 'react-native-svg';

const formes = [
  'Plaque',
  'Cornière Face Vue ext',
  'Cornière Face Vue int',
  'Pliage en U Face Vue ext',
  'Pliage en U Face Vue int',
  'Bavette Face Vue ext',
  'Bavette Face Vue int',
  'Bavette goutte d’eau',
  'Pliage d’appui',
  'Profilé',
  'Omega Face Vue ext',
  'Omega Face Vue int',
] as const;
type ShapeName = typeof formes[number];

const initialDims: Record<ShapeName, Record<string, string>> = {
  Plaque: { c1: '120' },
  'Cornière Face Vue ext': { c1: '100', c2: '50' },
  'Cornière Face Vue int': { c1: '100', c2: '50' },
  'Pliage en U Face Vue ext': { c1: '60', c2: '120', c3: '60' },
  'Pliage en U Face Vue int': { c1: '60', c2: '120', c3: '60' },
  'Bavette Face Vue ext': { c1: '100', c2: '40', c3: '60' },
  'Bavette Face Vue int': { c1: '100', c2: '40', c3: '60' },
  'Bavette goutte d’eau': { c1: '100', c2: '40', c3: '20' },
  'Pliage d’appui': { c1: '80', c2: '40', c3: '60', c4: '40' },
  Profilé: { c1: '60', c2: '60', c3: '60', c4: '60' },
  'Omega Face Vue ext': { c1: '40', c2: '120', c3: '40', c4: '20' },
  'Omega Face Vue int': { c1: '40', c2: '120', c3: '40', c4: '20' },
};

export default function PliageCroquis() {
  const [shape, setShape] = useState<ShapeName>('Plaque');
  const [dims, setDims] = useState(initialDims[shape]);
  const router = useRouter();

  const handleChange = (key: string, value: string) =>
    setDims(prev => ({ ...prev, [key]: value }));

  const val = (key: string) => parseFloat(dims[key] || '0');
  const startX = 50;
  const startY = 200;

  const drawShape = () => {
    const L = val('c1');
    const H = val('c2');
    const V = val('c3');
    const X = val('c4');

    switch (shape) {
      case 'Plaque':
        return [
          <Line
            key="l"
            x1={startX}
            y1={startY}
            x2={startX + L}
            y2={startY}
            stroke="black"
            strokeWidth={3}
          />,
          <SvgText
            key="tL"
            x={startX + L / 2}
            y={startY - 10}
            fontSize="12"
            textAnchor="middle"
          >
            {L} mm
          </SvgText>,
        ];

      case 'Cornière Face Vue ext':
        return [
          <Line key="h" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="v" x1={startX + L} y1={startY} x2={startX + L} y2={startY + H} stroke="black" strokeWidth={3} />,
          <SvgText key="tH" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tV" x={startX + L + 15} y={startY + H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
        ];

      case 'Cornière Face Vue int':
        return [
          <Line key="h2" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="v2" x1={startX + L} y1={startY} x2={startX + L} y2={startY - H} stroke="black" strokeWidth={3} />,
          <SvgText key="tH2" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tV2" x={startX + L + 15} y={startY - H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
        ];

      case 'Pliage en U Face Vue ext':
        return [
          <Line key="u1" x1={startX} y1={startY} x2={startX} y2={startY - L} stroke="black" strokeWidth={3} />,
          <Line key="u2" x1={startX} y1={startY - L} x2={startX + H} y2={startY - L} stroke="black" strokeWidth={3} />,
          <Line key="u3" x1={startX + H} y1={startY - L} x2={startX + H} y2={startY} stroke="black" strokeWidth={3} />,
          <SvgText key="tU1" x={startX - 10} y={startY - L / 2} fontSize="12" textAnchor="end">
            {L} mm
          </SvgText>,
          <SvgText key="tU2" x={startX + H / 2} y={startY - L - 10} fontSize="12" textAnchor="middle">
            {H} mm
          </SvgText>,
          <SvgText key="tU3" x={startX + H + 10} y={startY - L / 2} fontSize="12" textAnchor="start">
            {L} mm
          </SvgText>,
        ];

      case 'Pliage en U Face Vue int':
        return [
          <Line key="i1" x1={startX} y1={startY} x2={startX} y2={startY + L} stroke="black" strokeWidth={3} />,
          <Line key="i2" x1={startX} y1={startY + L} x2={startX + H} y2={startY + L} stroke="black" strokeWidth={3} />,
          <Line key="i3" x1={startX + H} y1={startY + L} x2={startX + H} y2={startY} stroke="black" strokeWidth={3} />,
          <SvgText key="tI1" x={startX - 10} y={startY + L / 2} fontSize="12" textAnchor="end">
            {L} mm
          </SvgText>,
          <SvgText key="tI2" x={startX + H / 2} y={startY + L + 12} fontSize="12" textAnchor="middle">
            {H} mm
          </SvgText>,
          <SvgText key="tI3" x={startX + H + 10} y={startY + L / 2} fontSize="12" textAnchor="start">
            {L} mm
          </SvgText>,
        ];

      case 'Bavette Face Vue ext':
        return [
          <Line key="b1" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="b2" x1={startX + L} y1={startY} x2={startX + L} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="b3" x1={startX + L} y1={startY + H} x2={startX + L + V} y2={startY + H} stroke="black" strokeWidth={3} />,
          <SvgText key="tB1" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tB2" x={startX + L + 15} y={startY + H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
          <SvgText key="tB3" x={startX + L + V / 2} y={startY + H + 12} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
        ];

      case 'Bavette Face Vue int':
        return [
          <Line key="bi1" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="bi2" x1={startX + L} y1={startY} x2={startX + L} y2={startY - H} stroke="black" strokeWidth={3} />,
          <Line key="bi3" x1={startX + L} y1={startY - H} x2={startX + L + V} y2={startY - H} stroke="black" strokeWidth={3} />,
          <SvgText key="tBI1" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tBI2" x={startX + L + 15} y={startY - H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
          <SvgText key="tBI3" x={startX + L + V / 2} y={startY - H - 10} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
        ];

      case 'Bavette goutte d’eau':
        return [
          <Line key="g1" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="g2" x1={startX + L} y1={startY} x2={startX + L} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="g3" x1={startX + L} y1={startY + H} x2={startX + L + V} y2={startY + H + V} stroke="black" strokeWidth={3} />,
          <SvgText key="tG1" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tG2" x={startX + L + 15} y={startY + H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
          <SvgText key="tG3" x={startX + L + V / 2} y={startY + H + V + 12} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
        ];

      case 'Pliage d’appui':
        return [
          <Line key="a1" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="a2" x1={startX + L} y1={startY} x2={startX + L} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="a3" x1={startX + L} y1={startY + H} x2={startX + L + V} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="a4" x1={startX + L + V} y1={startY + H} x2={startX + L + V} y2={startY + H + X} stroke="black" strokeWidth={3} />,
          <SvgText key="tA1" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tA2" x={startX + L + 15} y={startY + H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
          <SvgText key="tA3" x={startX + L + V / 2} y={startY + H + 12} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
          <SvgText key="tA4" x={startX + L + V + 15} y={startY + H + X / 2} fontSize="12" textAnchor="start">
            {X} mm
          </SvgText>,
        ];

      case 'Profilé':
        return [
          <Line key="p1" x1={startX} y1={startY} x2={startX + L} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="p2" x1={startX + L} y1={startY} x2={startX + L} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="p3" x1={startX + L} y1={startY + H} x2={startX} y2={startY + H} stroke="black" strokeWidth={3} />,
          <Line key="p4" x1={startX} y1={startY + H} x2={startX} y2={startY} stroke="black" strokeWidth={3} />,
          <SvgText key="tP1" x={startX + L / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {L} mm
          </SvgText>,
          <SvgText key="tP2" x={startX + L + 15} y={startY + H / 2} fontSize="12" textAnchor="start">
            {H} mm
          </SvgText>,
          <SvgText key="tP3" x={startX + L / 2} y={startY + H + 12} fontSize="12" textAnchor="middle">
            {H} mm
          </SvgText>,
          <SvgText key="tP4" x={startX - 15} y={startY + H / 2} fontSize="12" textAnchor="end">
            {H} mm
          </SvgText>,
        ];

      case 'Omega Face Vue ext':
        return [
          <Line key="o1" x1={startX} y1={startY} x2={startX} y2={startY - L} stroke="black" strokeWidth={3} />,
          <Line key="o2" x1={startX} y1={startY - L} x2={startX + H} y2={startY - L} stroke="black" strokeWidth={3} />,
          <Line key="o3" x1={startX + H} y1={startY - L} x2={startX + H} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="o4" x1={startX + H} y1={startY} x2={startX + H + V} y2={startY} stroke="black" strokeWidth={3} />,
          <SvgText key="tO1" x={startX - 10} y={startY - L / 2} fontSize="12" textAnchor="end">
            {L} mm
          </SvgText>,
          <SvgText key="tO2" x={startX + H / 2} y={startY - L - 10} fontSize="12" textAnchor="middle">
            {H} mm
          </SvgText>,
          <SvgText key="tO3" x={startX + H + 10} y={startY - L / 2} fontSize="12" textAnchor="start">
            {L} mm
          </SvgText>,
          <SvgText key="tO4" x={startX + H + V / 2} y={startY + 12} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
        ];

      case 'Omega Face Vue int':
        return [
          <Line key="oi1" x1={startX} y1={startY} x2={startX} y2={startY + L} stroke="black" strokeWidth={3} />,
          <Line key="oi2" x1={startX} y1={startY + L} x2={startX + H} y2={startY + L} stroke="black" strokeWidth={3} />,
          <Line key="oi3" x1={startX + H} y1={startY + L} x2={startX + H} y2={startY} stroke="black" strokeWidth={3} />,
          <Line key="oi4" x1={startX + H} y1={startY} x2={startX + H + V} y2={startY} stroke="black" strokeWidth={3} />,
          <SvgText key="tOI1" x={startX - 10} y={startY + L / 2} fontSize="12" textAnchor="end">
            {L} mm
          </SvgText>,
          <SvgText key="tOI2" x={startX + H / 2} y={startY + L + 12} fontSize="12" textAnchor="middle">
            {H} mm
          </SvgText>,
          <SvgText key="tOI3" x={startX + H + 10} y={startY + L / 2} fontSize="12" textAnchor="start">
            {L} mm
          </SvgText>,
          <SvgText key="tOI4" x={startX + H + V / 2} y={startY - 10} fontSize="12" textAnchor="middle">
            {V} mm
          </SvgText>,
        ];

      default:
        return null;
    }
  };

  const valider = () => {
    router.push({
      pathname: '/authenticated/Summary',
      params: { shape, dims: JSON.stringify(dims) },
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{shape}</Text>

      <ScrollView style={styles.form}>
        {Object.entries(initialDims[shape]).map(([key]) => (
          <View key={key} style={styles.inputGroup}>
            <Text style={styles.label}>{key.toUpperCase()} (mm)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={dims[key]}
              onChangeText={val => handleChange(key, val)}
            />
          </View>
        ))}

        <View style={styles.shapeSelector}>
          {formes.map(f => (
            <Text
              key={f}
              style={[styles.shapeButton, shape === f && styles.shapeSelected]}
              onPress={() => {
                setShape(f);
                setDims(initialDims[f]);
              }}
            >
              {f}
            </Text>
          ))}
        </View>

        <TouchableOpacity onPress={valider} style={styles.button}>
          <Text style={styles.buttonText}>Valider le croquis</Text>
        </TouchableOpacity>
      </ScrollView>

      <Svg width="100%" height="300" viewBox="0 0 300 300">
        {drawShape()}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 18, textAlign: 'center', marginBottom: 10, fontWeight: '600' },
  form: { marginBottom: 10 },
  inputGroup: { marginBottom: 10 },
  label: { fontWeight: '500', marginBottom: 4 },
  input: {
    backgroundColor: '#eee',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 16,
  },
  shapeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: 12,
  },
  shapeButton: {
    backgroundColor: '#ddd',
    padding: 6,
    margin: 4,
    borderRadius: 6,
    color: '#000',
  },
  shapeSelected: {
    backgroundColor: '#007BFF',
    color: '#fff',
  },
  button: {
    backgroundColor: '#28a745',
    paddingVertical: 12,
    borderRadius: 8,
    marginTop: 16,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: '600',
  },
});
