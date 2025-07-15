import { useLocalSearchParams } from 'expo-router';
import { router } from 'expo-router';
import React from 'react';
import {
  Dimensions,
  ScrollView,
  StyleSheet,
  Text, TouchableOpacity,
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

interface Page5Props {
  handleNext: () => void;
  handleBack: () => void;
  surveyData: SurveyData;
}

export default function Page5() {
  const { surveyData: surveyDataString } = useLocalSearchParams();
  const surveyData = JSON.parse(surveyDataString as string);
  const { pet_info } = surveyData;

  const handleNext = () => {
    router.push({ pathname: '/mbti/part1/page6'} )
  };
  const handleBack = () => {
    router.push({ pathname: '/mbti/part1/page4'} )
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Review Your Pet's Info</Text>
      <View style={styles.infoBox}>
        <Text style={styles.label}>Name: <Text style={styles.value}>{pet_info.PetName}</Text></Text>
        <Text style={styles.label}>Species: <Text style={styles.value}>{pet_info.PetSpecies}</Text></Text>
        <Text style={styles.label}>Breed: <Text style={styles.value}>{pet_info.PetBreed}</Text></Text>
        <Text style={styles.label}>Gender: <Text style={styles.value}>{pet_info.PetGender}</Text></Text>
        <Text style={styles.label}>Spayed/Neutered: <Text style={styles.value}>{pet_info.PetSex}</Text></Text>
        <Text style={styles.label}>Age: <Text style={styles.value}>{pet_info.PetAge}</Text></Text>
        <Text style={styles.label}>Weight: <Text style={styles.value}>{pet_info.weight}</Text></Text>
        <Text style={styles.label}>Birthday: <Text style={styles.value}>{pet_info.birthday}</Text></Text>
        <Text style={styles.label}>Arrival Date: <Text style={styles.value}>{pet_info.arrivetime}</Text></Text>
      </View>
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.nextButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const { height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#FFFDF9',
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 22,
    color: '#27355D',
    fontWeight: 'bold',
    marginBottom: 24,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 32,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  label: {
    fontSize: 16,
    color: '#27355D',
    marginBottom: 8,
    fontWeight: '600',
  },
  value: {
    fontWeight: '400',
    color: '#715A44',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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
    backgroundColor: '#5777D0',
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
