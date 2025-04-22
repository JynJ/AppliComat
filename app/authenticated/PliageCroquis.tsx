import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Canvas, Line, Text as SkiaText, useFont, vec } from '@shopify/react-native-skia';

const formes = ['Plaque', 'Cornière Face vue ext', 'Pliage en U Face vue ext'] as const;
type ShapeName = typeof formes[number];

const initialDims: Record<ShapeName, Record<string, string>> = {
  'Plaque': { c1: '120' },
  'Cornière Face vue ext': { c1: '100', c2: '30' },
  'Pliage en U Face vue ext': { c1: '40', c2: '120', c3: '40' },
};

export default function PliageCroquis() {
  const [shape, setShape] = useState<ShapeName>('Plaque');
  const [dims, setDims] = useState(initialDims[shape]);
  const font = useFont(require('../../assets/fonts/SpaceMono-Regular.ttf'), 14);
  const router = useRouter();

  const handleChange = (key: string, value: string) => {
    setDims(prev => ({ ...prev, [key]: value }));
  };

  const val = (key: string) => parseFloat(dims[key] || '0');
  const scale = 1;
  const startX = 50;
  const startY = 200;

  const drawShape = () => {
    switch (shape) {
      case 'Plaque': {
        const l = val('c1');
        return (
          <>
            <Line p1={vec(startX, startY)} p2={vec(startX + l, startY)} color="black" strokeWidth={3} />
            <SkiaText x={startX + l / 2 - 10} y={startY - 10} text={`${l} mm`} color="blue" font={font} />
          </>
        );
      }
      case 'Cornière Face vue ext': {
        const h = val('c1');
        const v = val('c2');
        return (
          <>
            <Line p1={vec(startX, startY)} p2={vec(startX + h, startY)} color="black" strokeWidth={3} />
            <Line p1={vec(startX, startY)} p2={vec(startX, startY - v)} color="black" strokeWidth={3} />
            <SkiaText x={startX + h / 2 - 10} y={startY - 10} text={`${h} mm`} color="red" font={font} />
            <SkiaText x={startX - 35} y={startY - v / 2 + 5} text={`${v} mm`} color="blue" font={font} />
          </>
        );
      }
      case 'Pliage en U Face vue ext': {
        const g = val('c1');
        const b = val('c2');
        const d = val('c3');
        return (
          <>
            <Line p1={vec(startX, startY)} p2={vec(startX, startY - g)} color="black" strokeWidth={3} />
            <Line p1={vec(startX, startY - g)} p2={vec(startX + b, startY - g)} color="black" strokeWidth={3} />
            <Line p1={vec(startX + b, startY - g)} p2={vec(startX + b, startY)} color="black" strokeWidth={3} />
            <SkiaText x={startX - 35} y={startY - g / 2 + 5} text={`${g} mm`} color="blue" font={font} />
            <SkiaText x={startX + b / 2 - 10} y={startY - g - 10} text={`${b} mm`} color="red" font={font} />
            <SkiaText x={startX + b + 10} y={startY - d / 2 + 5} text={`${d} mm`} color="blue" font={font} />
          </>
        );
      }
    }
  };

  const validerCroquis = () => {
    router.push({
      pathname: '/authenticated/Summary',
      params: {
        shape,
        dims: JSON.stringify(dims),
      },
    });
  };

  if (!font) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Forme : {shape}</Text>

      <ScrollView style={styles.form}>
        {Object.keys(initialDims[shape]).map((key) => (
          <View key={key} style={styles.inputGroup}>
            <Text style={styles.label}>{key.toUpperCase()} (mm)</Text>
            <TextInput
              style={styles.input}
              keyboardType="numeric"
              value={dims[key]}
              onChangeText={(val) => handleChange(key, val)}
              placeholder="0"
            />
          </View>
        ))}

        <View style={styles.shapeSelector}>
          {formes.map((f) => (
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

        {/* BOUTON DE VALIDATION */}
        <TouchableOpacity onPress={validerCroquis} style={styles.button}>
          <Text style={styles.buttonText}>Valider le croquis</Text>
        </TouchableOpacity>
      </ScrollView>

      <Canvas style={styles.canvas}>{drawShape()}</Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 18, textAlign: 'center', marginBottom: 10, fontWeight: 'bold' },
  form: { marginBottom: 10 },
  inputGroup: { marginBottom: 10 },
  label: { fontWeight: '600', marginBottom: 4 },
  input: {
    backgroundColor: '#eee',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 6,
    fontSize: 16,
  },
  canvas: {
    height: 300,
    backgroundColor: '#F5F5F5',
    borderRadius: 8,
  },
  shapeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 15,
    justifyContent: 'center',
  },
  shapeButton: {
    backgroundColor: '#ddd',
    padding: 8,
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
    marginTop: 20,
  },
  buttonText: {
    textAlign: 'center',
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
