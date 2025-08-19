import { router, Stack, Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { useColorScheme } from '@/hooks/useColorScheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { display: 'none' },
        // ...other tab bar options
      }}
    >
   
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    borderWidth: 0,
    borderTopWidth: 0,
    height: 100,
    paddingBottom: 30,
    paddingTop: 0,
    backgroundColor: '#FFFDFA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 10.5,
    zIndex: 1,
    overflow: 'visible',
  },
  tabIcon: {
    width: 40,
    height: 40,
    marginTop: 10,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    marginTop: 10,
  },
  middleIconContainer1: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFDFA',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -15 },
    shadowOpacity: 0.1,
    shadowRadius: 15.5,
    zIndex: 10,
  },
  middleIconContainer2: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#B8C7F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleIcon: {
    width: 30,
    height: 30,
  },
  shadowMask: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 32.5,
    backgroundColor: 'transparent',
  },
});
