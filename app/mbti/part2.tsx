import { useSurvey } from '@/context/SurveryContext';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import {
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const router = useRouter();


const Part2: React.FC = () => {
  const { surveyData } = useSurvey();
  useEffect(() => {
    console.log('surveyData', surveyData);
  }, []);
  const navigation = useNavigation();

  const handleNext = () => {
    router.push('/mbti/questions/question1')
  };


  return (
    <View style={styles.container}>
      <View style={styles.contentContainer}>
        <Text style={styles.headerText}>
          This test is divided into two parts.
        </Text>
        <Text style={styles.partLabel}>Part 2</Text>
        <Text style={styles.titleText}>Behavior Quiz</Text>
        <Image
          source={require('../../assets/images/part1.png')}
          style={styles.petImage}
          resizeMode="contain"
        />
        <Text style={styles.descriptionText}>
        Your pet's daily behaviors and habits reflect its unique MBTI personality.
        </Text>
      </View>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={{ color: 'white', fontSize: 18, fontWeight: 'bold' }}>Let's go</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 0,
  },
  contentContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: 750,
    marginHorizontal: 'auto',
  },
  headerText: {
    marginTop: 40,
    fontSize: 14,
    color: '#C3C3C3',
    fontWeight: '400',
    lineHeight: 20,
  },
  partLabel: {
    marginTop: 20,
    fontSize: 20,
    color: '#5777D0',
    fontWeight: '600',
    lineHeight: 28,
  },
  titleText: {
    fontSize: 32,
    color: '#27355D',
    fontWeight: '600',
    lineHeight: 40,
  },
  petImage: {
    width: width - 80,
    height: width - 80,
    marginTop: 8,
  },
  descriptionText: {
    marginTop: 12,
    maxWidth: width - 100,
    fontSize: 14,
    color: '#27355D',
    fontWeight: '400',
    lineHeight: 20,
    textAlign: 'left',
  },
  buttonContainer: {
    position: 'absolute',
    width: '100%',
    bottom: 60,
    flexDirection: 'column',
    alignItems: 'center',
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 150,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#5777D0',
  },
});

export default Part2; 