import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';
import { useUser } from '@/context/UserContext';
import { supabase } from '../utils/supabaseClient';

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

export default function HomeScreen() {
  const router = useRouter();
  const { petProfile, addPetProfile, resetPetProfile, updatePetProfile, removePetProfile } = usePetProfile();
  const [manageMode, setManageMode] = useState(false);
  const { user, setUser , logout} = useUser();
  const { updatedPet } = useLocalSearchParams();

  useEffect(() => {
    if (!user) {
      console.log('user not found, back to login', user);
      router.replace('/(auth)/login');
    }
  }, [user]);

  // useEffect(() => {
  //   if (!user) {
  //     router.replace('/mbti/part1');
  //   }
  // }, [user]);

  const removePetProfileFromSupabase = async (petId: string) => {

    try {
      const deletePromises = [
        // Delete from user_pets
        supabase
          .from('user_pets')
          .delete()
          .eq('pet_id', petId)
          .eq('email', user?.email),
        
        // Delete from conversations
        supabase
          .from('conversations')
          .delete()
          .eq('pet_id_int', petId)
          .eq('user_id', user?.id),
        
        // Remove from local state (wrap in Promise)
        Promise.resolve(removePetProfile(petId))
      ];
    
      const results = await Promise.all(deletePromises);
      
      console.log('All deletions completed successfully');
      console.log('user_pets result:', results[0]);
      console.log('conversations result:', results[1]);
      
    } catch (error) {
      console.error('One or more deletions failed:', error);
      // Handle the error - maybe show a message to user
    }


  };




  useEffect(() => {
    if (updatedPet) {
      const updated = JSON.parse(updatedPet as string);
      updatePetProfile(updated); 
    }
  }, [updatedPet]);


  const renderItem = (pet: any) => {
    const size = Math.floor(Math.random() * 100) + 120;

    return (
      pet.locked != true ? (
      <TouchableOpacity
        key={pet.id}
        onPress={() => router.push({ pathname: '/aichat/aichat', params: { pet: JSON.stringify(pet) } })}
      >

        {manageMode && (
          <TouchableOpacity
            style={{
              position: 'absolute',
              width: 30,
              height: 30,
              top: 20,
              right: 20,
              zIndex: 2,
              justifyContent: 'center',
              alignItems: 'center',
              backgroundColor: 'rgba(255,0,0,0.8)',
              borderRadius: 15,
          
            }}
            onPress={() => {
              removePetProfileFromSupabase(pet.id);
            }}
          >
            <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 20 }}>✕</Text>
          </TouchableOpacity>
        )}
      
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
    ): (
      <TouchableOpacity
      key={pet.id}
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: 'rgba(255,255,255,0.01)', 
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1,
        shadowColor: '#FFC542',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
        elevation: 8, 
      }}
      onPress={() => router.push({ pathname: '/hatch/hatch', params: { pet: JSON.stringify(pet) } })}
      activeOpacity={0.7}
     >
       {manageMode && (
      <TouchableOpacity
        style={{
          position: 'absolute',
          width: 30,
          height: 30,
          top: 20,
          right: 20,
          zIndex: 2,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(255,0,0,0.8)',
          borderRadius: 15,
      
        }}
        onPress={() => {
          removePetProfile(pet.id);
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold', fontSize: 20 }}>✕</Text>
      </TouchableOpacity>
    )}

    <Image
      source={require('../../assets/pet-egg/locked-yellow.png')}
      style={{
        width: size , // Larger than the circle
        height: size,
        position: 'absolute',
        zIndex: 0,
      }}
      resizeMode="contain"
     />
      <View style={styles.lockedlabelContainer}>
        <Text style={styles.petName}>{pet.name}</Text>
      </View>
    </TouchableOpacity>
  
  )
  );
  };

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer}>
        <Text style={styles.title}>My Pets</Text>
        {/* <TouchableOpacity onPress={() => logout()}> */}
         <TouchableOpacity onPress={() => setManageMode(!manageMode)}>
            <Text style={{ fontSize: 16, color: '#27355D', fontWeight: '700', marginRight: 30, marginTop: 5 }}>
              {manageMode ? 'Done' : 'Manage'}
            </Text>
         </TouchableOpacity>
        
      </View>
      <ScrollView contentContainerStyle={styles.petsContainer}>
        {petProfile && petProfile.map(renderItem)}
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/pet-form/step0')}
        >
          <Ionicons name="add" size={50}  color="white" />
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingBottom: 0,
    backgroundColor: '#FFFDF9',
  },
  titleContainer: {
    marginTop: 50,
    marginBottom: 0,
    borderBottomWidth: 1,
    borderBottomColor: '#C9C9C9',
    height: 60,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1C1C1C',
    marginLeft: 30,
    fontFamily: 'Inter',
   
  },
  petsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    alignItems: 'center',

  
  },
  petItem: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    position: 'relative',
  },
  petImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 5,

  },
  lockedContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    margin: 10,
    position: 'relative',
    // backgroundColor: 'red',
  },
  lockedimage: {
    width: '250%',
    height: '250%',
    borderRadius: 150,
    left: 0,
    top: 0,
 
  },
  labelContainer: {
    marginTop: -30,
    height: 30,
    width: 80,
    backgroundColor: hexToRgba('#B8E9F9', 0.7),
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedlabelContainer: {
    marginTop: 140,
    height: 30,
    width: 80,
    backgroundColor: hexToRgba('#B8E9F9', 0.7),
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#715A44',
  },
  addButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#D1D7EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
});