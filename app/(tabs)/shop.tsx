import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function ShopScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Shop Screen</Text>
      <Text style={styles.subtitle}>Coming Soon!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0E9DD',
  },
  title: {
    fontSize: 25,
    color: '#715A44',
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    color: '#715A44',
    marginTop: 10,
  },
}); 