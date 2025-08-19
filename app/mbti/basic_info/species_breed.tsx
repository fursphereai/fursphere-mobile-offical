import { useSurvey } from '@/context/SurveryContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const router = useRouter();

const speciesOptions = ['Dog', 'Cat', 'Other'];
const dogBreeds = [
  'Not Sure', 'Akita', 'Alaskan Malamute', 'American Bulldog', 'American Cocker Spaniel',
  'Australian Cattle Dog', 'Australian Shepherd', 'Basset Hound', 'Beagle', 'Belgian Malinois',
  'Bernese Mountain Dog', 'Bichon Frise', 'Border Collie', 'Boston Terrier', 'Boxer',
  'British Bulldog', 'Bull Terrier', 'Bullmastiff', 'Cairn Terrier', 'Cavalier King Charles Spaniel',
  'Chihuahua', 'Chinese Crested', 'Chow Chow', 'Cocker Spaniel', 'Collie', 'Corgi', 'Dachshund',
  'Dalmatian', 'Doberman Pinscher', 'French Bulldog', 'German Shepherd', 'Golden Retriever',
  'Great Dane', 'Greyhound', 'Havanese', 'Husky', 'Jack Russell Terrier', 'Japanese Chin',
  'Keeshond', 'King Charles Spaniel', 'Labrador Retriever', 'Lhasa Apso', 'Maltese', 'Mastiff',
  'Miniature Pinscher', 'Miniature Schnauzer', 'Mixed Breed', 'Newfoundland', 'Norwich Terrier',
  'Papillon', 'Pekingese', 'Pembroke Welsh Corgi', 'Pit Bull', 'Pomeranian', 'Poodle',
  'Pug', 'Rottweiler', 'Saint Bernard', 'Samoyed', 'Schnauzer', 'Shar Pei', 'Shetland Sheepdog',
  'Shiba Inu', 'Shih Tzu', 'Siberian Husky', 'Staffordshire Bull Terrier', 'Tibetan Mastiff',
  'Toy Poodle', 'Vizsla', 'Weimaraner', 'West Highland White Terrier', 'Whippet', 'Yorkshire Terrier'
];

const catBreeds = ['Not Sure', 'Abyssinian', 'American Bobtail', 'American Curl', 'American Shorthair',
  'American Wirehair', 'Arabian Mau', 'Balinese', 'Bengal', 'Birman', 'Bombay', 'British Longhair',
  'British Shorthair', 'Burmese', 'Burmilla', 'Chartreux', 'Chausie', 'Colorpoint Shorthair',
  'Cornish Rex', 'Cymric', 'Devon Rex', 'Egyptian Mau', 'European Burmese', 'Exotic Shorthair',
  'Havana Brown', 'Himalayan', 'Japanese Bobtail', 'Khao Manee', 'Korat', 'LaPerm', 'Maine Coon',
  'Manx', 'Munchkin', 'Nebelung', 'Norwegian Forest', 'Ocicat', 'Oriental Longhair',
  'Oriental Shorthair', 'Persian', 'Peterbald', 'Pixiebob', 'Ragdoll', 'Russian Blue',
  'Savannah', 'Scottish Fold', 'Selkirk Rex', 'Siamese', 'Siberian', 'Singapura', 'Snowshoe',
  'Somali', 'Sphynx', 'Tonkinese', 'Toyger', 'Turkish Angora', 'Turkish Van'
];

const otherBreeds = ['Rabbit', 'Hamster', 'Dragon Cat', 'Parrot', 'Turtle', 'Other'];

const SpeciesBreed: React.FC = () => {
  const navigation = useNavigation();
  const [speciesIndex, setSpeciesIndex] = useState<number | null>(null);
  const [breedIndex, setBreedIndex] = useState<number | null>(null);
  const [customBreed, setCustomBreed] = useState('');
  const [speciesModalVisible, setSpeciesModalVisible] = useState(false);
  const [breedModalVisible, setBreedModalVisible] = useState(false);
  const { updateSurveyData, surveyData } = useSurvey();

  const getBreedOptions = () => {
    if (speciesIndex === 0) return dogBreeds;
    if (speciesIndex === 1) return catBreeds;
    return otherBreeds;
  };

  const breedOptions = getBreedOptions();

  const handleSpeciesChange = (index: number) => {
    setSpeciesIndex(index);
    setBreedIndex(null);

    setSpeciesModalVisible(false);
    console.log('speciesOptions[index]', speciesOptions[index]);
    updateSurveyData('pet_info', null,'PetSpecies', speciesOptions[index]);
    console.log('surveyData', surveyData);
  };


  const handleBreedChange = (index: number) => {
    setBreedIndex(index);
    setBreedModalVisible(false);
    updateSurveyData('pet_info', null, 'PetBreed', breedOptions[index]);
    console.log('surveyData', surveyData);
  };

  const handleNext = () => {
    router.push('/mbti/basic_info/gender')
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* ✅ Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progress} />
          <View style={styles.dot1}><View style={styles.dot1Center} /></View>
          <View style={styles.dot2}><View style={styles.dot2Center} /></View>
        </View>
        <Text style={styles.progressText}>1/16</Text>
      </View>

      {/* ✅ Scrollable Content */}
      <ScrollView contentContainerStyle={styles.scrollContainer} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>My pet is a</Text>

        <View style={styles.pickerRow}>
          <TouchableOpacity style={styles.dropdown} onPress={() => setSpeciesModalVisible(true)}>
            <Text style={speciesIndex !== null ? styles.dropdownText : styles.dropdownPlaceholder}>
              {speciesIndex !== null ? speciesOptions[speciesIndex] : 'Select species'}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => speciesIndex !== null && setBreedModalVisible(true)}
            disabled={speciesIndex === null}
          >
            <Text style={breedIndex !== null ? styles.dropdownText : styles.dropdownPlaceholder}>
              {breedIndex !== null ? breedOptions[breedIndex] : 'Select breed'}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>

        <Text style={styles.helperText}>
          *If you can not find your pet's breed in our list, please enter here
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Please enter a breed / species"
          placeholderTextColor="#94A3B8"
          value={customBreed}
          onChangeText={setCustomBreed}
        />
      </ScrollView>

      {/* ✅ Bottom Buttons */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.backButton]} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={handleNext}>
          <Ionicons name="chevron-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* ✅ Modals */}
      <Modal transparent animationType="slide" visible={speciesModalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <FlatList
              data={speciesOptions}
              keyExtractor={(item) => item}
              renderItem={({ item, index }) => (
                <Pressable style={styles.modalItem} onPress={() => handleSpeciesChange(index)}>
                  <Text style={styles.modalItemText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>

      <Modal transparent animationType="slide" visible={breedModalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <FlatList
              data={breedOptions}
              keyExtractor={(item) => item}
              renderItem={({ item, index }) => (
                <Pressable style={styles.modalItem} onPress={() => handleBreedChange(index)}>
                  <Text style={styles.modalItemText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  scrollContainer: {
    paddingTop: 24,
    paddingBottom: 140,
  },
  progressBarContainer: {
    width: '100%',
    height: 40,
    backgroundColor: '#EEF1FA',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  progressBar: {
    width: '70%',
    height: 10,
    borderRadius: 12,
    backgroundColor: '#D1D7EF',
    position: 'relative',
  },
  progress: {
    width: '6.25%',
    height: 10,
    borderRadius: 12,
    backgroundColor: '#5777D0',
  },
  dot1: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#27355D',
    position: 'absolute',
    left: '31.25%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot1Center: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'white',
  },
  dot2: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#FFC542',
    position: 'absolute',
    left: '56.25%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot2Center: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'white',
  },
  progressText: {
    fontSize: 13,
    fontWeight: '400',
  },
  title: {
    fontSize: 16,
    color: '#101828',
    marginLeft: 24,
    marginBottom: 16,
    marginTop: 12
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 24,
    gap: 12,
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flex: 1,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 22,
    height: 44,
    paddingHorizontal: 16,
    backgroundColor: '#fff',
  },
  dropdownText: {
    fontSize: 16,
    color: '#1E293B',
  },
  dropdownPlaceholder: {
    fontSize: 16,
    color: '#94A3B8',
  },
  helperText: {
    marginHorizontal: 24,
    marginTop: 16,
    fontSize: 13,
    color: '#9CA3AF',
  },
  input: {
    height: 44,
    marginTop: 8,
    marginHorizontal: 24,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 22,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#1E293B',
    backgroundColor: '#fff',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#fff',
    padding: 20,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    maxHeight: '50%',
  },
  modalItem: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  modalItemText: {
    fontSize: 16,
    color: '#1E293B',
  },
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    position: 'absolute',
    bottom: 40,
    left: 32,
    right: 32,
  },
  button: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backButton: {
    backgroundColor: '#D1D7EF',
  },
  nextButton: {
    backgroundColor: '#5777D0',
  },
});

export default SpeciesBreed;
