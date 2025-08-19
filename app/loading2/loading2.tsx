import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, Animated, Easing, Alert } from 'react-native';
import { Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { verifyLoginCode } from '../utils/supabaseAuth';
import { useUser } from '../../context/UserContext';
import { usePetProfile } from '../../context/PetProfileContext';
import { supabase } from '../utils/supabaseClient';

export default function LoadingScreen() {
  const router = useRouter();
  const { user } = useUser();

  const { setPetProfile } = usePetProfile();
  
  const spinValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  const { newPet } = useLocalSearchParams();
  const parsedNewPet = newPet ? JSON.parse(newPet as string) : {};
  const { petProfile } = usePetProfile();

  

  useEffect(() => {
    // Handle authentication and data fetching
    const handleAuthentication = async () => {
      try {

        // Fetch pet data


        console.log('parsedNewPet', parsedNewPet);


         const petToInsert = {
          pet_name: parsedNewPet.name,
          pet_photo_public_url: parsedNewPet.photo,
          pet_species: parsedNewPet.species,
          pet_breed: parsedNewPet.breed,
          pet_gender: parsedNewPet.gender,
          pet_age: parsedNewPet.age,
          pet_relationship: parsedNewPet.relationship,
          pet_locked:  parsedNewPet.id === '1' ? false : true,
        };

        
        const { error: insertError } = await supabase
          .from('user_pet_data')
          .insert(petToInsert)
          .eq('email', user?.id);

        if (insertError) {
          console.error('Error inserting pets:', insertError);
        } 

       
    
   

        // Navigate based on whether user has pets
      
         
          router.replace('/(tabs)');
      

      } catch (error) {
        console.error('Authentication error:', error);
        Alert.alert(
          'Login Failed', 
          error instanceof Error ? error.message : 'Invalid code',
          [
            {
              text: 'OK',
              onPress: () => router.back()
            }
          ]
        );
      }
    };
   
      handleAuthentication();
    
  }, []);

  useEffect(() => {
    // Create spinning animation
    const spin = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    );

    // Create pulsing animation
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleValue, {
          toValue: 1.1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(scaleValue, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ])
    );

    spin.start();
    pulse.start();

    return () => {
      spin.stop();
      pulse.stop();
    };
  }, []);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
    
      
      <View style={styles.loadingDots}>
        <View style={[styles.dot, styles.dot1]} />
        <View style={[styles.dot, styles.dot2]} />
        <View style={[styles.dot, styles.dot3]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  logoContainer: {
    width: 120,
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  logo: {
    width: 80,
    height: 80,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#27355D',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 40,
    textAlign: 'center',
  },
  loadingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#4A6CF7',
    marginHorizontal: 4,
  },
  dot1: {
    opacity: 0.3,
  },
  dot2: {
    opacity: 0.6,
  },
  dot3: {
    opacity: 1,
  },
}); 