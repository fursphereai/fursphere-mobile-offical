import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
// import { PetProfileContext } from '../PetProfileContext'; // adjust path as needed
// import { userContext } from '../userauth'; // adjust path as needed
import { useRouter } from 'expo-router';
import { Buffer } from 'buffer';
import { usePetProfile } from '../../context/PetProfileContext';

function hexToRgba(hex: string, alpha: number) {
  let r = 0, g = 0, b = 0;
  if (hex.length === 4) {
    r = parseInt(hex[1] + hex[1], 16);
    g = parseInt(hex[2] + hex[2], 16);
    b = parseInt(hex[3] + hex[3], 16);
  } else if (hex.length === 7) {
    r = parseInt(hex[1] + hex[2], 16);
    g = parseInt(hex[3] + hex[4], 16);
    b = parseInt(hex[5] + hex[6], 16);
  }
  return `rgba(${r},${g},${b},${alpha})`;
}

export default function PetsScreen() {
  const router = useRouter();
  const { petProfile } = usePetProfile();

  // If you need userId, you can get it like this:
  // const { userId } = useContext(userContext);
  

  const renderItem = (pet: any) => {
    const size = Math.floor(Math.random() * 100) + 140;
    console.log('pet', pet);
  
    return (
      <TouchableOpacity
        key={pet.id}
        onPress={() => router.push({ pathname: '/aichat/aichat', params: { pet: JSON.stringify(pet) } })}
      >
        <View style={styles.petItem}>
          <Image
            source={{ uri: pet.photo }}
            style={[styles.petImage, { width: size, height: size, borderRadius: size / 2 }]}
          />
          <View style={styles.labelContainer}>
            <Text style={styles.petName}>{pet.name}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>My Pets</Text>
      </View>
      <ScrollView contentContainerStyle={styles.petsContainer}>
        {petProfile && petProfile.map(renderItem)}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/pet-form/step1')}
        >
          <Ionicons name="add" size={60} color="white" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingRight: 20,
    paddingLeft: 20,
    paddingBottom: 0,
    backgroundColor: '#FFFDF9',
  },
  titleContainer: {
    marginTop: 45,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#715A44',
  },
  petsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',
  },
  petItem: {
    alignItems: 'center',
    margin: 10,
    position: 'relative',
  },
  petImage: {
    width: 120,
    height: 120,
    borderColor: 'gray',
    borderWidth: 0.5,
    borderRadius: 60,
    marginBottom: 5,
  },
  labelContainer: {
    position: 'absolute',
    height: 30,
    width: 80,
    bottom: 10,
    left: 10,
    backgroundColor: hexToRgba('#B8E9F9', 0.7),
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#715A44',
  },
  addButton: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#DDD',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
});