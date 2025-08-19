import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width, height } = Dimensions.get('window');
const router = useRouter();
import { useSurvey } from '@/context/SurveryContext';



interface GenderProps {
  onGenderChange?: (gender: string) => void;
  onBack?: () => void;
  onNext?: () => void;
}




const Gender: React.FC<GenderProps> = ({ onGenderChange, onBack, onNext }) => {
  const navigation = useNavigation();
  const [selectedGender, setSelectedGender] = useState('');
  const { updateSurveyData, surveyData } = useSurvey();

  const genderOptions = [
    { text: 'Male', value: 'male', emoji: '🐾 💙' },
    { text: 'Female', value: 'female', emoji: '🐾 💖' }
  ];

  useEffect(() => {
    // Load saved gender data from storage
    loadSavedGender();
  }, []);

  const loadSavedGender = async () => {
    try {
      // In a real app, you would use AsyncStorage or similar
      // const userInfo = await AsyncStorage.getItem('userInfo');
      // if (userInfo) {
      //   const parsedUserInfo = JSON.parse(userInfo);
      //   if (parsedUserInfo.gender) {
      //     setSelectedGender(parsedUserInfo.gender);
      //   }
      // }
    } catch (error) {
      console.error('Error loading saved gender:', error);
    }
  };

  const handleSelect = (gender: string) => {
    setSelectedGender(gender);
    updateSurveyData('pet_info',null, 'PetGender', gender);
    if (onGenderChange) {
      onGenderChange(gender);
    }
  };

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      navigation.goBack();
    }
  };

  const handleNext = async () => {
    if (!selectedGender) {
      Alert.alert('Please select a gender');
      return;
    }
    // ... 其它逻辑
    router.push('/mbti/basic_info/age');
  };

  return (
    <View style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progress} />
          <View style={styles.dot1}>
            <View style={styles.dot1Center} />
          </View>
          <View style={styles.dot2}>
            <View style={styles.dot2Center} />
          </View>
        </View>
        <Text style={styles.progressText}>2/16</Text>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.subtitle}>What is your pet's gender?</Text>
      </View>

      {/* Gender Selector */}
      <View style={styles.genderSelector}>
        <View style={styles.genderOptions}>
          {genderOptions.map((option) => (
            <TouchableOpacity
              key={option.value}
              style={[
                styles.genderOption,
                selectedGender === option.value && 
                (option.value === 'male' ? styles.selectedMale : 
                 option.value === 'female' ? styles.selectedFemale : 
                 styles.selectedOther)
              ]}
              onPress={() => handleSelect(option.value)}
            >
              <Text style={[
                styles.genderText,
                selectedGender === option.value && styles.selectedText
              ]}>
                {option.emoji}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.navButton} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.navButton, styles.nextButton]} 
          onPress={handleNext}
        >
          <Ionicons name="chevron-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
    width: '12.5%', // 2/16 * 100%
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
    left: '31.25%', // 5/16 * 100% - 10px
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
    left: '56.25%', // 9/16 * 100% - 10px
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
  header: {
    position: 'absolute',
    top: 80,
    left: 30,
  },
  subtitle: {
    fontSize: 16,
    color: '#101828',
  },
  genderSelector: {
    position: 'absolute',
    width: '100%',
    top: 125,
    left: 20,
  },
  genderOptions: {
    flexDirection: 'row',
    gap: 9,
    width: '100%',
  },
  genderOption: {
    width: 128,
    height: 44,
    backgroundColor: '#fff',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: '#717680',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#5777D0',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 2,
  },
  selectedMale: {
    borderColor: '#5777D0',
    backgroundColor: '#5777D0',
    shadowColor: '#5777D0',
    shadowOpacity: 0.2,
  },
  selectedFemale: {
    borderColor: '#FF8DA1',
    backgroundColor: '#FF8DA1',
    shadowColor: '#FF8DA1',
    shadowOpacity: 0.2,
  },
  selectedOther: {
    borderColor: '#9B59B6',
    backgroundColor: '#9B59B6',
    shadowColor: '#9B59B6',
    shadowOpacity: 0.2,
  },
  genderText: {
    fontSize: 24,
    color: '#333',
  },
  selectedText: {
    color: '#fff',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D1D7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButton: {
    backgroundColor: '#5777D0',
  },
});

export default Gender; 