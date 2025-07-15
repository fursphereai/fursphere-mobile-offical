import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Dimensions,
    FlatList,
    Modal,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { router } from 'expo-router';

interface SurveyData {
  pet_info: {
    PetSpecies: string;
    PetBreed: string;
    // ...add other fields as needed
  };
  // ...add other categories as needed
}

interface BasicInfoScreenProps {
  handleNext: () => void;
  surveyData: SurveyData;
  updateAnswer: (category: string, subCategory: any | null, field: string, value: string) => void;
}

const PetSpecies = ['Dog', 'Cat', 'Others'];

const getPetBreed = (species: string) => {
  if (species === 'Dog') return ['Labrador', 'Poodle', 'Bulldog', 'Other'];
  if (species === 'Cat') return ['Siamese', 'Persian', 'Maine Coon', 'Other'];
  return ['Other'];
};

export default function Page2() {

  const { surveyData: surveyDataString } = useLocalSearchParams();
  const surveyData = JSON.parse(surveyDataString as string);

  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const [selectedSpecies, setSelectedSpecies] = useState(surveyData.pet_info.PetSpecies || '');
  const [selectedBreed, setSelectedBreed] = useState(surveyData.pet_info.PetBreed || '');
  const [customBreed, setCustomBreed] = useState('');

  const PetBreed = getPetBreed(selectedSpecies);

  // useEffect(() => {
  //   setSelectedBreed('');
  //   setSurveyData({ ...surveyData, pet_info: { ...surveyData.pet_info, PetBreed: '' } });
  // }, [selectedSpecies]);

  // const handleNextPage2 = () => {
  //   if (surveyData.pet_info.PetSpecies && surveyData.pet_info.PetBreed)
  //     router.push({ pathname: '/mbti/part1/page3', params: { surveyData: JSON.stringify(updatedSurveyData) } })
  // };
  const handleNextPage2 = () => {
    console.log('handleNextPage2');
      router.push({ pathname: '/mbti/part1/page3', params: { surveyData: JSON.stringify(surveyData) } })
  };

  const nextButtonBg = (surveyData.pet_info.PetSpecies && surveyData.pet_info.PetBreed)
    ? '#5777D0' : '#C3C3C3';

  return (
    <View style={styles.container}>
      <Text style={styles.label}>My pet is a</Text>

      {/* Species selector */}
      <TouchableOpacity style={styles.selector} onPress={() => setIsOpen(true)}>
        <Text style={styles.selectorText}>
          {surveyData.pet_info.PetSpecies || 'Species'}
        </Text>
      </TouchableOpacity>

      {/* Breed selector */}
      <TouchableOpacity
        style={[styles.selector, { marginTop: 12 }]}
        onPress={() => setIsOpen2(true)}
        disabled={!surveyData.pet_info.PetSpecies}
      >
        <Text style={styles.selectorText}>
          {surveyData.pet_info.PetBreed || 'Breed'}
        </Text>
      </TouchableOpacity>

      {/* Custom breed input */}
      {surveyData.pet_info.PetBreed === 'Other' && (
        <TextInput
          placeholder="Please enter a breed / species"
          style={styles.textInput}
          value={customBreed}
          onChangeText={text => {
            setCustomBreed(text);
            // updateAnswer('pet_info', null, 'PetBreed', text);
          }}
        />
      )}

      <TouchableOpacity
        style={[styles.nextButton, { backgroundColor: nextButtonBg }]}
        onPress={handleNextPage2}
        // disabled={nextButtonBg === '#C3C3C3'}
      >
        <Text style={styles.nextButtonText}>
          Next112ß
        </Text>
      </TouchableOpacity>

      {/* Species Modal */}
      <Modal transparent visible={isOpen} onRequestClose={() => setIsOpen(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <FlatList
              data={PetSpecies}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setSelectedSpecies(item);
                    // updateAnswer('pet_info', null, 'PetSpecies', item);
                    setIsOpen(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
            />
          </View>
        </View>
      </Modal>

      {/* Breed Modal */}
      <Modal transparent visible={isOpen2} onRequestClose={() => setIsOpen2(false)}>
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            <FlatList
              data={PetBreed}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.modalOption}
                  onPress={() => {
                    setSelectedBreed(item);
                    // updateAnswer('pet_info', null, 'PetBreed', item);
                    setIsOpen2(false);
                  }}
                >
                  <Text style={styles.modalOptionText}>{item}</Text>
                </TouchableOpacity>
              )}
              keyExtractor={(item) => item}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const { height: screenHeight } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1, padding: 20, backgroundColor: '#FFFDF9',
    justifyContent: 'center'
  },
  label: {
    fontSize: 16, marginBottom: 8, color: '#27355D'
  },
  selector: {
    height: 44, borderColor: '#717680', borderWidth: 1,
    borderRadius: 22, justifyContent: 'center', paddingHorizontal: 16,
    backgroundColor: '#fff'
  },
  selectorText: {
    fontSize: 16, color: '#27355D'
  },
  textInput: {
    height: 44, borderColor: '#717680', borderWidth: 1,
    borderRadius: 22, marginTop: 12, paddingLeft: 12, color: '#27355D'
  },
  nextButton: {
    position: 'absolute',
    bottom: screenHeight * 0.1,
    alignSelf: 'center',
    width: 101, height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center'
  },
  nextButtonText: {
    fontSize: 16, color: '#fff'
  },
  modalBackdrop: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'center', alignItems: 'center'
  },
  modalContent: {
    backgroundColor: '#fff', width: '80%', maxHeight: '50%',
    borderRadius: 12, paddingVertical: 10
  },
  modalOption: {
    paddingVertical: 12, paddingHorizontal: 16
  },
  modalOptionText: {
    fontSize: 16, color: '#27355D'
  },
});
