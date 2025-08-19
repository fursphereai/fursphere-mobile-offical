import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, TextInput } from 'react-native';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import RNPickerSelect from 'react-native-picker-select';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';

export default function Step2() {
  const router = useRouter();
  // const { updatePetProfile } = usePetProfile();
  const { formData } = useLocalSearchParams();
  const parsedFormData = formData ? JSON.parse(formData as string) : {};
  
  const { control, handleSubmit } = useForm();
  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [breed, setBreed] = useState('');

  const onSubmit = () => {
    // updatePetProfile({ name, species, breed });
    const updatedFormData = { ...parsedFormData, name: name, species: species, breed: breed };
    console.log('测试updatedFormData', updatedFormData);
    router.push({
      pathname: '/pet-form/step3',
      params: {
        formData: JSON.stringify(updatedFormData)
      }
    });
  };

  const speciesOptions = [
    { label: 'Dog', value: 'Dog' },
    { label: 'Cat', value: 'Cat' },
    { label: 'Fish', value: 'Fish' },
    { label: 'Bird', value: 'Bird' },
    { label: 'Reptile', value: 'Reptile' },
  ];
  
  const breedOptions = {
    Dog: [
      { label: 'Golden Retriever', value: 'Golden Retriever' },
      { label: 'Labrador Retriever', value: 'Labrador Retriever' },
      { label: 'German Shepherd', value: 'German Shepherd' },
      { label: 'Bulldog', value: 'Bulldog' },
      { label: 'Poodle', value: 'Poodle' },
      { label: 'Beagle', value: 'Beagle' },
      { label: 'Dachshund', value: 'Dachshund' },
      { label: 'Shih Tzu', value: 'Shih Tzu' },
      { label: 'Chihuahua', value: 'Chihuahua' },
      { label: 'Siberian Husky', value: 'Siberian Husky' },
    ],
    Cat: [
      { label: 'Siamese', value: 'Siamese' },
      { label: 'British Shorthair', value: 'British Shorthair' },
      { label: 'Maine Coon', value: 'Maine Coon' },
      { label: 'Persian', value: 'Persian' },
      { label: 'Ragdoll', value: 'Ragdoll' },
      { label: 'Bengal', value: 'Bengal' },
      { label: 'Sphynx', value: 'Sphynx' },
      { label: 'Abyssinian', value: 'Abyssinian' },
      { label: 'Russian Blue', value: 'Russian Blue' },
      { label: 'Scottish Fold', value: 'Scottish Fold' },
    ],
    Fish: [
      { label: 'Goldfish', value: 'Goldfish' },
      { label: 'Betta', value: 'Betta' },
      { label: 'Guppy', value: 'Guppy' },
      { label: 'Tetra', value: 'Tetra' },
      { label: 'Angelfish', value: 'Angelfish' },
      { label: 'Cichlid', value: 'Cichlid' },
      { label: 'Molly', value: 'Molly' },
      { label: 'Platy', value: 'Platy' },
      { label: 'Swordtail', value: 'Swordtail' },
      { label: 'Danio', value: 'Danio' },
    ],
    Bird: [
      { label: 'Parakeet', value: 'Parakeet' },
      { label: 'Cockatiel', value: 'Cockatiel' },
      { label: 'Canary', value: 'Canary' },
      { label: 'Finch', value: 'Finch' },
      { label: 'Lovebird', value: 'Lovebird' },
      { label: 'Cockatoo', value: 'Cockatoo' },
      { label: 'Macaw', value: 'Macaw' },
      { label: 'African Grey', value: 'African Grey' },
      { label: 'Budgie', value: 'Budgie' },
      { label: 'Conure', value: 'Conure' },
    ],
    Reptile: [
      { label: 'Bearded Dragon', value: 'Bearded Dragon' },
      { label: 'Leopard Gecko', value: 'Leopard Gecko' },
      { label: 'Ball Python', value: 'Ball Python' },
      { label: 'Corn Snake', value: 'Corn Snake' },
      { label: 'Crested Gecko', value: 'Crested Gecko' },
      { label: 'Turtle', value: 'Turtle' },
      { label: 'Tortoise', value: 'Tortoise' },
      { label: 'Iguana', value: 'Iguana' },
      { label: 'Chameleon', value: 'Chameleon' },
      { label: 'Anole', value: 'Anole' },
    ],
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={30} color="#D0D0D0" />
        </TouchableOpacity>
        <Text style={styles.stepText}>2/4</Text>
      </View>

      <Text style={styles.title}>What is your pet’s name?</Text>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type Name"
          value={name}
          onChangeText={setName}
        />
      </View>

      <Text style={styles.title}>What is the species of your pet?</Text>
      <View style={styles.dropdowncontainer}>
        <RNPickerSelect
          placeholder={{ label: "Select", value: null }}
          onValueChange={setSpecies}
          items={speciesOptions}
          style={pickerSelectStyles}
          Icon={() => (
            <FontAwesomeIcon
              size={40}
              color={'#D0D0D0'}
              style={{ paddingTop: 15, paddingRight: 25 }}
              name="chevron-down"
            />
          )}
        />
      </View>

      <Text style={styles.title}>What is the breed of your pet?</Text>
      <View style={styles.dropdowncontainer}>
        <RNPickerSelect
          placeholder={{ label: "Select", value: null }}
          onValueChange={setBreed}
          items={species ? breedOptions[species as keyof typeof breedOptions] : []}
          style={pickerSelectStyles}
          Icon={() => (
            <FontAwesomeIcon
              size={40}
              color={'#D0D0D0'}
              style={{ paddingTop: 15, paddingRight: 25 }}
              name="chevron-down"
            />
          )}
        />
      </View>

      <TouchableOpacity style={styles.nextButton} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    backgroundColor: '#E8E8E8',
    borderColor: '#E8E8E8',
    borderRadius: 40,
    width: 280,
    height: 70,
    color: 'black',
    fontSize: 20,
    paddingLeft: 20,
  },
  placeholder: {
    color: '#D0D0D0',
    fontSize: 20,
    paddingLeft: 20,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: 'purple',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
  },
});

const styles = StyleSheet.create({
  inputContainer: {
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  input: {
    backgroundColor: '#E8E8E8',
    borderColor: '#E8E8E8',
    borderRadius: 40,
    width: 280,
    height: 70,
    paddingLeft: 30,
    fontSize: 20,
  },
  dropdowncontainer: {
    marginTop: 30,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: '#FFFDF9',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 70,
    padding: 10,
    width: '90%',
  },
  backButton: {},
  stepText: {
    fontSize: 20,
    color: '#D0D0D0',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    marginTop: 30,
    color: '#715A44',
  },
  nextButton: {
    marginTop: 110,
    height: 50,
    width: 250,
    borderRadius: 40,
    backgroundColor: '#5676CF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 22,
  },
});