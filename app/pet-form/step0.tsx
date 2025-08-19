import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';



export default function Step0() {
  
  const router = useRouter();
 




 



    return (
        <View style = {styles.container}>
            <Text style = {styles.title}>Hey! Pet parent,</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => router.push('/mbti/part1')}
        >
          <Ionicons name="add" size={80}  color="white" />
        </TouchableOpacity>
        <Image source={require('../../assets/form/step0.png')} style={styles.image} />
        <Text style = {styles.title2}>Create the very first 
        <Text style = { {color: '#5777D0'}}> Fursona </Text>
          of your pet!</Text>
        <Text style = {styles.title3}>They can’t wait to talk to you. 💬</Text>
  
        <Text style = {styles.title4}>Learn More</Text>
        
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
    fontSize: 20,
    fontWeight: '600',
    color: '#5777D0',
    width: '80%',
    marginTop: 200,
    textAlign: 'center',
  },
  title2: {
    fontSize: 20,
    fontWeight: '700',
    color: '#101828',
    width: '80%',
    marginTop: 30,
    textAlign: 'center',
  },
  title3: {
    fontSize: 14,
    fontWeight: '400',
    color: '#101828',
    width: '80%',
    marginTop: 30,
    textAlign: 'center',
  },
  title4: {
    fontSize: 14,
    fontWeight: '400',
    color: '#5777D0',
    width: '80%',
    marginTop: 100,
    textAlign: 'center',
    textDecorationLine: 'underline',
  },

  addButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#D1D7EF',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 20,
  },
  image: {
    width: 350,
    height: 100,
    marginTop: 0,
    resizeMode: 'contain',
  
  },
 
});