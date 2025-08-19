import { useSurvey } from '@/context/SurveryContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';
import * as React from 'react';
import { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const router = useRouter();

interface NamePhotoProps {
  onNameChange?: (name: string) => void;
  onPhotoChange?: (photo: string) => void;
  onBack?: () => void;
  onNext?: () => void;
  onSkip?: () => void;
}

const NamePhoto: React.FC<NamePhotoProps> = ({ onNameChange, onPhotoChange, onBack, onNext, onSkip }) => {
  const navigation = useNavigation();
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState('');
  const { updateSurveyData, surveyData } = useSurvey();

  const handleNameInput = (value: string) => {
    setName(value);
    if (onNameChange) onNameChange(value);
    updateSurveyData('pet_info', null, 'PetName', value);
  };

  const choosePhoto = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets && result.assets.length > 0) {
      setPhoto(result.assets[0].uri);
      if (onPhotoChange) onPhotoChange(result.assets[0].uri);
      updateSurveyData('pet_info', null, 'PetPhoto', result.assets[0].uri);
    }
  };

  const handleBack = () => {
    if (onBack) onBack();
    else navigation.goBack();
  };

  const handleSkip = () => {
    router.push('/mbti/part2');
  };

  const handleNext = async () => {
    if (!name) {
      Alert.alert('Please enter a name and upload a photo');
      return;
    }
    router.push('/mbti/part2');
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
        <Text style={styles.progressText}>4/16</Text>
      </View>

      {/* Form */}
      <View style={styles.form}>
        <View style={styles.formItem}>
          <Text style={styles.label}>What is his/her name?</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter name"
            value={name}
            onChangeText={handleNameInput}
          />
        </View>
        <View style={styles.formItem}>
          <Text style={styles.label1}>Please upload his/her amazing photo</Text>
          <TouchableOpacity style={styles.uploadArea} onPress={choosePhoto}>
            {photo ? (
              <Image source={{ uri: photo }} style={styles.preview} resizeMode="cover" />
            ) : (
              <View style={styles.uploadPlaceholder}>
                <Text style={styles.uploadIcon}>+</Text>
                <Text style={styles.uploadText}>Tap to upload photo</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonContainerLeft}>
        <TouchableOpacity style={[styles.navButton, styles.previous]} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
      </View>
      <TouchableOpacity style={styles.buttonContainerCenter} onPress={handleSkip}>
        <Text style={{ fontSize: 18 }}>Skip</Text>
      </TouchableOpacity>
      <View style={styles.buttonContainerRight}>
        <TouchableOpacity style={[styles.navButton, styles.next]} onPress={handleNext}>
          <Ionicons name="chevron-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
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
    width: '25%', // 4/16 * 100%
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
  form: {
    position: 'absolute',
    top: 40,
    width: '100%',
    backgroundColor: '#F5F5F5',
  },
  formItem: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    color: '#101828',
    marginLeft: 30,
    marginTop: 40,
    marginBottom: 20,
  },
  label1: {
    fontSize: 16,
    color: '#101828',
    marginLeft: 30,
    marginTop: 20,
  },
  input: {
    width: width - 80,
    height: 44,
    backgroundColor: '#f8f9fa',
    borderRadius: 22,
    paddingHorizontal: 12,
    fontSize: 15,
    color: '#333',
    borderWidth: 1,
    borderColor: '#717680',
    marginLeft: 20,
  },
  uploadArea: {
    marginTop: 20,
    marginLeft: 20,
    width: width / 2,
    aspectRatio: 1,
    backgroundColor: '#f8f9fa',
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#717680',
  },
  preview: {
    width: '100%',
    height: '100%',
  },
  uploadPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  uploadIcon: {
    fontSize: 30,
    color: '#5777D0',
    marginBottom: 8,
  },
  uploadText: {
    fontSize: 13,
    color: '#666',
  },
  buttonContainerLeft: {
    position: 'absolute',
    bottom: 40,
    left: 32,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainerCenter: {
    borderRadius: 22,
    fontSize: 16,
    bottom: 40,
    left: width / 2 - 60,
    width: 120,
    height: 44,
    position: 'absolute',
    borderWidth: 1,
    borderColor: '#C3C3C3',
    color: '#1C1C1C',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  buttonContainerRight: {
    position: 'absolute',
    bottom: 40,
    right: 32,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#D1D7EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  previous: {
    backgroundColor: '#D1D7EF',
  },
  next: {
    backgroundColor: '#5777D0',
  },
});

export default NamePhoto; 