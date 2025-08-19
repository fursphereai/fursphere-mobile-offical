import React, { useState, useContext, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';
import { supabase } from '../utils/supabaseClient';
import { useUser } from '../../context/UserContext';
import { useSurvey } from '../../context/SurveryContext';



export default function Hatch2Screen() {
  const router = useRouter();

  const { surveyData } = useSurvey();

  useEffect(() => {
    console.log('surveyData', surveyData);
  }, [surveyData]);

  const [relationship, setRelationship] = useState(" ");
  const [petData, setPetData] = useState({});
  const { petProfile } = usePetProfile();


  const { updatePetProfile, addPetProfile } = usePetProfile();
  const name = surveyData.pet_info.PetName || ' ';
  

  const onSubmit = async () => {

    const petData = {
      id: petProfile.length + 1,
      name: surveyData.pet_info.PetName,
      photo: surveyData.pet_info.PetPhoto,
      species: surveyData.pet_info.PetSpecies,
      breed: surveyData.pet_info.PetBreed,
      gender: surveyData.pet_info.PetGender,
      age: surveyData.pet_info.PetAge,
      locked: petProfile.length > 0 ? true : false,
      relationship: relationship,
      description: 'This is a description',
    };

   

    addPetProfile(petData as any);
    console.log('petProfile', petProfile);

    router.push({ pathname: '/mbti/questions/loading', params: { petId: petData.id } });
   
  }; 



 



    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>👋 You're about to hatch the Fursona of {name}.</Text>
         <View
          style={{
            marginTop: 50,
            width: 150,
            height: 150,
            borderRadius: 50,
            backgroundColor: 'rgba(255,255,255,0.01)', 
            // backgroundColor: 'red',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1,
            shadowColor: '#FFC542',
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.5,
            shadowRadius: 8,
            elevation: 8, 
          }}
       
         >
        <Image
          source={require('../../assets/pet-egg/locked-yellow.png')}
          style={{
            width: 150, // Larger than the circle
            height: 150,
            position: 'absolute',
            zIndex: 0,
          }}
          resizeMode="contain"
         />
          
        </View>
        <Text style = {styles.title}>Be aware! It isn’t your real {name}—it’s {name}’s soulprint.</Text>
        <Text style = {styles.title2}>It can speak {name}’s mind, tell you what {name} like, how {name} feel, and how much {name} care about you.</Text>
        <Text style = {styles.title2}>*What do you think {name} would call you?</Text>
        <TextInput
          style={styles.input}
          placeholder="E.g. Mom, Dad, My servant ..."
          value={relationship}
          onChangeText={setRelationship}
        />
         <Text style = {styles.title4}>Tap Hatch, and let a part of {name} stay with you—forever. 🐾</Text>
         <TouchableOpacity style = {styles.hatchButton} 
           onPress={onSubmit}>
          <Text style = {styles.hatchButtonText}>Hatch</Text>
          <Ionicons name="chevron-forward" size={24} color="white" />
         </TouchableOpacity>
         </View>
        )
      }
  



const styles = StyleSheet.create({
  container: {
    flex: 1,

    alignItems: 'center',
    backgroundColor: '#FFFDF9',
  },
  title: {
    fontSize: 12,
    fontWeight: '400',
    color: '#232323',
    width: '80%',
    marginTop: 50,
    textAlign: 'center',
  },
  title2: {
    fontSize: 12,
    fontWeight: '400',
    color: '#232323',
    width: '80%',
    marginTop: 30,
    textAlign: 'center',
  },
  title4: {
    fontSize: 12,
    fontWeight: '400',
    color: '#232323',
    width: '80%',
    marginTop: 40,
    textAlign: 'center',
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
    borderWidth: 3,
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
   
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  lockedlabelContainer: {
    marginTop: 140,
    height: 30,
    width: 80,
  
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  petName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#715A44',
  },
  input: {
    marginTop: 40,
    paddingLeft: 20,
    width: '80%',
    height: 45,
    borderWidth: 1,
    borderColor: '#C9C9C9',
    borderRadius: 22.5,
  },
  hatchButton: {
    width: 130,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#5777D0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    flexDirection: 'row',
    marginTop: 30,
  
  },
  hatchButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});