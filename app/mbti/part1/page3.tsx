import { router, useLocalSearchParams } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

interface SurveyData {
  pet_info: {
    PetSpecies: string;
    PetBreed: string;
    PetGender: string;
    PetSex: string;
    PetAge: string;
    PetName: string;
    // ...add other fields as needed
  };
  // ...add other categories as needed
}

interface Page3Props {
  handleNext: () => void;
  handleBack: () => void;
  surveyData: SurveyData;
  updateAnswer: (category: string, subCategory: any | null, field: string, value: string) => void;
}

const genderOptions = ['Male', 'Female'];
const sexOptions = ['Neutered', 'Spayed', 'Intact'];


export default function Page3() {
  const { surveyData: surveyDataString } = useLocalSearchParams();
  const surveyData = JSON.parse(surveyDataString as string);

  const [petName, setPetName] = useState(surveyData.pet_info.PetName || '');
  const [petAge, setPetAge] = useState(surveyData.pet_info.PetAge || '');

  const isNextEnabled =
    surveyData.pet_info.PetGender &&
    surveyData.pet_info.PetSex &&
    petAge &&
    petName;

  const handleNext = () => {
      router.push({ pathname: '/mbti/part1/page4', params: { surveyData: JSON.stringify(surveyData) } })
  };
  const handleBack = () => {
    router.push({ pathname: '/mbti/part1/page2'} )
  };


  const nextButtonBg = isNextEnabled ? '#5777D0' : '#C3C3C3';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Pet's Name</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your pet's name"
        value={petName}
        onChangeText={text => {
          setPetName(text);
          // updateAnswer('pet_info', null, 'PetName', text);
        }}
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Pet's Age</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your pet's age"
        value={petAge}
        onChangeText={text => {
          setPetAge(text);
          updateAnswer('pet_info', null, 'PetAge', text);
        }}
        keyboardType="numeric"
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Gender</Text>
      <View style={styles.optionsRow}>
        {genderOptions.map(option => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionButton,
              surveyData.pet_info.PetGender === option && styles.optionButtonSelected,
            ]}
            onPress={() => updateAnswer('pet_info', null, 'PetGender', option)}
          >
            <Text
              style={[
                styles.optionText,
                surveyData.pet_info.PetGender === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={[styles.label, { marginTop: 20 }]}>Spayed/Neutered Status</Text>
      <View style={styles.optionsRow}>
        {sexOptions.map(option => (
          <TouchableOpacity
            key={option}
            style={[
              styles.optionButton,
              surveyData.pet_info.PetSex === option && styles.optionButtonSelected,
            ]}
            onPress={() => updateAnswer('pet_info', null, 'PetSex', option)}
          >
            <Text
              style={[
                styles.optionText,
                surveyData.pet_info.PetSex === option && styles.optionTextSelected,
              ]}
            >
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: nextButtonBg }]}
          onPress={handleNext}
          // disabled={!isNextEnabled}
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const { height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#FFFDF9',
    justifyContent: 'flex-start',
  },
  label: {
    fontSize: 16,
    color: '#27355D',
    marginBottom: 8,
  },
  textInput: {
    height: 44,
    borderColor: '#717680',
    borderWidth: 1,
    borderRadius: 22,
    paddingLeft: 12,
    color: '#27355D',
    backgroundColor: '#fff',
  },
  optionsRow: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 8,
  },
  optionButton: {
    borderColor: '#717680',
    borderWidth: 1,
    borderRadius: 22,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginRight: 12,
    backgroundColor: '#fff',
  },
  optionButtonSelected: {
    backgroundColor: '#5777D0',
    borderColor: '#5777D0',
  },
  optionText: {
    color: '#27355D',
    fontSize: 16,
  },
  optionTextSelected: {
    color: '#fff',
    fontWeight: 'bold',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 40,
  },
  backButton: {
    backgroundColor: '#C3C3C3',
    borderRadius: 22,
    width: 101,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
  },
  nextButton: {
    borderRadius: 22,
    width: 101,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    color: '#fff',
    fontSize: 16,
  },
});

