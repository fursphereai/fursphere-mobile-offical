import { supabase } from '@/app/utils/supabaseClient';
import { usePetProfile } from '@/context/PetProfileContext';
import { useSurvey } from '@/context/SurveryContext';
import { useUser } from '@/context/UserContext';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Dimensions,
  Easing,
  Image,
  StyleSheet,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');

const dotColors = ['#5777D0', '#E5E7EB'];



const Loading: React.FC = () => {
  // Animated values for each dot
  const dot1 = useRef(new Animated.Value(0)).current;
  const dot2 = useRef(new Animated.Value(0)).current;
  const dot3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Animation for dot1
    Animated.loop(
      Animated.sequence([
        Animated.timing(dot1, { toValue: 1, duration: 400, useNativeDriver: false, easing: Easing.linear }),
        Animated.timing(dot1, { toValue: 0, duration: 1100, useNativeDriver: false, easing: Easing.linear }),
      ])
    ).start();
    // Animation for dot2
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot2, { toValue: 1, duration: 400, useNativeDriver: false, easing: Easing.linear }),
          Animated.timing(dot2, { toValue: 0, duration: 1100, useNativeDriver: false, easing: Easing.linear }),
        ])
      ).start();
    }, 200);
    // Animation for dot3
    setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(dot3, { toValue: 1, duration: 400, useNativeDriver: false, easing: Easing.linear }),
          Animated.timing(dot3, { toValue: 0, duration: 1100, useNativeDriver: false, easing: Easing.linear }),
        ])
      ).start();
    }, 400);
  }, [dot1, dot2, dot3]);

  const getDotColor = (animatedValue: Animated.Value) =>
    animatedValue.interpolate({
      inputRange: [0, 1],
      outputRange: dotColors,
    });

  const { petProfile } = usePetProfile();

  const { petId } = useLocalSearchParams();
  const { user } = useUser();


  const waitGetAiResult = async (surveyData: any) => {

      // try {

       
      
    
      //   const response = await handleSubmit(surveyData);
    
      
        
      //   if (response) {
           
      
      //     const resultData = await getResult(response.submission_id);
      //     setAiResult(JSON.stringify(resultData));
      //     console.log("resultData" + JSON.stringify(resultData));
          
      //   } else {
      //     console.error('Submission failed');
      //   }
      // } catch (error) {
      //   console.error('Error submitting survey:', error);
      // } 
      // router.push('/aichat/aichat');
      console.log('petId', petId);
      console.log('petProfile', petProfile);
      console.log('user', user?.email);
      const pet = await petProfile.find((pet: any) => pet.id == petId);
      


      try {
        const { data, error } = await supabase
          .from('user_pets')
          .insert([{
            email: user?.email,
            pet_id: pet?.id,
            pet_name: pet?.name,
            pet_photo_public_url: pet?.photo,
            pet_species: pet?.species,
            pet_breed: pet?.breed,
            pet_gender: pet?.gender,
            pet_age: pet?.age,
            pet_locked: pet?.locked,
            pet_relationship: pet?.relationship,
            ai_output_text: pet?.description,
          }])


    
        if (error) {
          console.error('Error saving pet data:', error);
          throw error;
        }
    
        console.log('Pet data saved successfully:', data);
       
      } catch (error) {
        console.error('Error in savePetToSupabase:', error);
        throw error;
      }


      try {
        const { data, error } = await supabase
          .from('conversations')
          .insert([{
            pet_id_int: pet?.id,
            user_id: user?.id,
            messages: [],
            summary: '',
          }])


    
        if (error) {
          console.error('Error saving conversation data:', error);
          throw error;
        }
    
        console.log('Conversation data saved successfully:', data);
       
      } catch (error) {
        console.error('Error in saveConversationToSupabase:', error);
        throw error;
      }

      console.log('pet', pet);
      if (pet) {
        setTimeout(() => {
          pet.locked == false ? router.push({ pathname: '/aichat/aichat', params: { pet: JSON.stringify(pet) } }) : router.push({ pathname: '/(tabs)'});
        }, 100);
      }
    };

    const { surveyData } = useSurvey();
    console.log('petProfile', petProfile);
    useEffect(() => {
      waitGetAiResult(surveyData);
    }, []);

  return (
    <View style={styles.loadingContainer}>
      <View style={styles.loadingModal}>
        <View style={styles.loadingContent}>
          <Image
            source={require('../../../assets/images/loading.gif')}
            style={styles.loadingImage}
            resizeMode="contain"
          />
          <View style={styles.loadingDots}>
            <Animated.View style={[styles.loadingDot, { backgroundColor: getDotColor(dot1) }]} />
            <Animated.View style={[styles.loadingDot, { backgroundColor: getDotColor(dot2) }]} />
            <Animated.View style={[styles.loadingDot, { backgroundColor: getDotColor(dot3) }]} />
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 50,
  },
  loadingModal: {
    width: width * 0.8,
    backgroundColor: 'white',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  loadingContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingImage: {
    width: 200,
    height: 200,
  },
  loadingDots: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 30,
    marginTop: 40,
  },
  loadingDot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 10,
  },
});

export default Loading; 