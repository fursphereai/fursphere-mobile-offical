import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';
import { supabase } from '../utils/supabaseClient';
import { useUser } from '../../context/UserContext';

export const options = {
  title: "My Custom Title",
  headerStyle: { backgroundColor: "#5777D0" },
  headerTintColor: "#fff", // color for back button and title
  headerTitleAlign: "center",
  // You can add more options here
};
export default function HatchScreen() {
  const router = useRouter();

  const { pet } = useLocalSearchParams();
  const petData = JSON.parse(pet as string);

  const [relationship, setRelationship] = useState(" ");
  const [updatedPet, setUpdatedPet] = useState(petData);

  const { updatePetProfile} = usePetProfile();

  const onSubmit = async () => {

    const updatedFormData = { ...petData, relationship: relationship, locked: petData.id == 1 ? false : true,};
    updatePetProfile(updatedFormData);
    console.log('updatedtest1', updatedFormData);
    router.push({pathname: '/loading3/loading3', params: { updatedPet: JSON.stringify(updatedFormData) }});
    console.log('updatedtest2');
  }; 



 



    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>👋 You're about to hatch the Fursona of {petData.name}.</Text>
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
        <Text style = {styles.title}>Be aware! It isn’t your real {petData.name}—it’s {petData.name}’s soulprint.</Text>
        <Text style = {styles.title2}>It can speak {petData.name}’s mind, tell you what {petData.name} like, how {petData.name} feel, and how much {petData.name} care about you.</Text>
        <Text style = {styles.title2}>*What do you think {petData.name} would call you?</Text>
        <TextInput
          style={styles.input}
          placeholder="E.g. Mom, Dad, My servant ..."
          value={relationship}
          onChangeText={setRelationship}
        />
         <Text style = {styles.title4}>Tap Hatch, and let a part of {petData.name} stay with you—forever. 🐾</Text>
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