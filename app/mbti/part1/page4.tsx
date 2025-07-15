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
    weight: string;
    birthday: string;
    arrivetime: string;
    // ...add other fields as needed
  };
  // ...add other categories as needed
}

interface Page4Props {
  handleNext: () => void;
  handleBack: () => void;
  surveyData: SurveyData;
  updateAnswer: (category: string, subCategory: any | null, field: string, value: string) => void;
}

export default function Page4() {
  const { surveyData: surveyDataString } = useLocalSearchParams();
  const surveyData = JSON.parse(surveyDataString as string);

  const [weight, setWeight] = useState(surveyData.pet_info.weight || '');
  const [birthday, setBirthday] = useState(surveyData.pet_info.birthday || '');
  const [arrivetime, setArrivetime] = useState(surveyData.pet_info.arrivetime || '');

  const handleNext = () => {
    console.log('handleNext');
    router.push({ pathname: '/mbti/part1/page5', params: { surveyData: JSON.stringify(surveyData) } })
  };
  const handleBack = () => {
    router.push({ pathname: '/mbti/part1/page3'} )
  };
  const isNextEnabled = weight && birthday && arrivetime;

  const nextButtonBg = isNextEnabled ? '#5777D0' : '#C3C3C3';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Pet's Weight (kg)</Text>
      <TextInput
        style={styles.textInput}
        placeholder="Enter your pet's weight"
        value={weight}
        onChangeText={text => {
          setWeight(text);
          // updateAnswer('pet_info', null, 'weight', text);
        }}
        keyboardType="numeric"
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Birthday</Text>
      <TextInput
        style={styles.textInput}
        placeholder="YYYY-MM-DD"
        value={birthday}
        onChangeText={text => {
          setBirthday(text);
          // updateAnswer('pet_info', null, 'birthday', text);
        }}
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Arrival Date</Text>
      <TextInput
        style={styles.textInput}
        placeholder="YYYY-MM-DD"
        value={arrivetime}
        onChangeText={text => {
          setArrivetime(text);
          // updateAnswer('pet_info', null, 'arrivetime', text);
        }}
      />

      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.nextButton, { backgroundColor: nextButtonBg }]}
          onPress={handleNext}
          // disabled={!isNextEnabled}
        >
          <Text style={styles.nextButtonText}>Nexq2t</Text>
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

