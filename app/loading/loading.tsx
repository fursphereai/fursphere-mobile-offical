import React, { useEffect, useRef } from 'react';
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

  const { setPetProfile, petProfile } = usePetProfile();
  
  const spinValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    // Handle authentication and data fetching
    const handleAuthentication = async () => {
      try {

        // Fetch pet data
        const { data, error } = await supabase
          .from('user_pets')
          .select('*')
          .eq('email', user?.email);
  

        if (error) {
          console.error('Error fetching pet data:', error);
          throw error;
        }

        console.log('Pet data fetched:', data);

        // Set pet profile
        if (data && data.length > 0) {
          setPetProfile(
            data.map((item: any, index: number) => ({
              id: item.pet_id,
              name: item.pet_name,
              photo: item.pet_photo_public_url,
              species: item.pet_species,
              breed: item.pet_breed,
              gender: item.pet_gender,
              age: item.pet_age,
              locked: item.pet_locked,
              relationship: item.pet_relationship,
              description: item.ai_output_text,
            }))
          );
          
        } else {
          setPetProfile([]);
        }

       
    
   

        // Navigate based on whether user has pets
        if (data && data.length > 0) {
          console.log('Navigating to (tabs) - user has pets');
          router.replace('/(tabs)');
        } else {
          console.log('Navigating to pet-form - user has no pets');
          router.replace('/pet-form/step0');
        }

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