import { View, Text, StyleSheet } from 'react-native';
import React from 'react';

export default function DevicesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Coming Very Soon!</Text>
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
}); 