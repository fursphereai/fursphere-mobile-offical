import { useSurvey } from '@/context/SurveryContext';
import { Ionicons } from '@expo/vector-icons';
import { Slider } from '@miblanchard/react-native-slider';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const router = useRouter();

const Question8: React.FC = () => {
  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState(0);
  const { updateSurveyData, surveyData } = useSurvey();


  const handleSliderChange = (value: number[]) => {

    setSelectedOption(value[0]);
    updateSurveyData('personality_and_behavior', 'Structure_Spontaneity', 'toy_out_of_reach', value[0].toString());
    console.log('surveyData', surveyData);

  };

 

  const handleBack = () => {
    router.push('/mbti/questions/question7');
  };

  const handleNext = () => {
    router.push('/mbti/questions/question9');
  };

  const handleSkip = () => {
    router.push('/mbti/questions/question9');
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
        <Text style={styles.progressText}>12/16</Text>
      </View>

      {/* Quiz */}
      <View style={styles.quizContainer}>
        <View style={styles.questionContainer}>
          <Text style={styles.questionText}>
          If you intentionally place your pet's desired toy or treat out of reach, how will he/she do?
          </Text>
        </View>

        <View style={styles.sliderContainer}>
          {/* Black center line (behind slider bar) */}
          <View style={styles.centerLine} />
          
          <Slider
            value={selectedOption}
            onValueChange={handleSliderChange}
            minimumValue={-5}
            maximumValue={0}
            step={1}
           
            minimumTrackTintColor={
              selectedOption < 0 ? '#C3C3C3' : '#C3C3C3'
            }
        
            thumbTintColor={
              selectedOption >= 0
                ? 'transparent'
                : '#FFC542'
              
            }
            containerStyle={styles.slider}
            trackStyle={{
              height: 12,
              backgroundColor: selectedOption >= 0 ? '#C3C3C3' : '#FFC542',
            }}
            thumbStyle={{ width: 25, height: 25, borderRadius: 12.5, marginLeft: selectedOption == 0 ? 10 : 0}}
            // renderThumbComponent={() => (
            //   <View style={styles.outerThumb}>
            //     <View style={styles.innerThumb} />
            //   </View>
            // )}
          />
          <Slider
            value={selectedOption}
            onValueChange={handleSliderChange}
            minimumValue={0}
            maximumValue={5}
            step={1}
           
            minimumTrackTintColor={
              selectedOption > 0 ? '#5777D0' : '#C3C3C3'
            }
        
            thumbTintColor={
              selectedOption < 0
                ? 'transparent'
                : '#5777D0'
            }
            containerStyle={styles.slider2}
            trackStyle={styles.track2}
            thumbStyle={{ width: 25, height: 25, borderRadius: 12.5, marginLeft: selectedOption == 0 ? -10 : 0}}
            // renderThumbComponent={() => (
            //   <View style={styles.outerThumb2}>
            //     <View style={styles.innerThumb2} />
            //   </View>
            // )}
          />



          <View style={styles.sliderLabels}>
            <Text style={styles.sliderLabel}>🤔Keep trying</Text>
            <Text style={styles.sliderLabel}>🙂‍Give up</Text>
          </View>
        </View>
      </View>

      {/* Navigation Buttons */}
      <View style={styles.buttonBar}>
        <TouchableOpacity style={[styles.navButton, styles.previous]} onPress={handleBack}>
          <Ionicons name="chevron-back" size={32} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.skipButton]} onPress={handleSkip}>
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.navButton, styles.next]} onPress={handleNext}>
          <Ionicons name="chevron-forward" size={32} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'flex-start',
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
    width: '75%',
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
    left: '29%',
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
    left: '54%',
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
  quizContainer: {
    width: width - 40,
    marginTop: 40,
    alignSelf: 'center',
  },
  questionContainer: {
    width: '100%',
    marginBottom: 20,
    alignItems: 'center',
  },
  questionText: {
    fontSize: 16,
    color: '#101828',
    textAlign: 'left',
    width: width - 80,
    lineHeight: 22,
  },
  sliderContainer: {
    marginTop: 20,
    width: '100%',
    alignItems: 'center',
    position: 'relative',
    paddingVertical: 20,
  },

  centerLine: {
    position: 'absolute',
    top: 0,
    left: (width - 40) / 2 - 1,
    width: 2,
    height: 40,
    backgroundColor: '#000',
    borderRadius: 1,

  },
  slider: {
    width: width - 220,
    alignSelf: 'center',
    position: 'absolute',
    top: 0,
    left: 0 ,
  },
  slider2: {
    width: width - 220,
    alignSelf: 'center',
    position: 'absolute',
    top: 0,
    right: 0,

  },
 
  track2: {
    height: 12,
    backgroundColor: '#C3C3C3',
  },
  // outerThumb: {
  //   width: 28,
  //   height: 28,
  //   borderRadius: 14,
  //   backgroundColor: '#D1D7EF',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  // innerThumb: {
  //   width: 16,
  //   height: 16,
  //   borderRadius: 8,
  //   backgroundColor: '#5777D0',
  // },
  // outerThumb2: {
  //   width: 28,
  //   height: 28,
  //   borderRadius: 14,
  //   backgroundColor: '#D1D7EF',
  //   alignItems: 'center',
  //   justifyContent: 'center',
  // },
  // innerThumb2: {
  //   width: 16,
  //   height: 16,
  //   borderRadius: 8,
  //   backgroundColor: '#5777D0',
  // },
  sliderLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width - 60,
    marginTop: 50,
  },
  sliderLabel: {
    fontSize: 14,
    color: '#101828',
  },
  buttonBar: {
    position: 'absolute',
    bottom: 40,
    width: width,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 32,
  },
  navButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  previous: {
    backgroundColor: '#D1D7EF',
  },
  next: {
    backgroundColor: '#5777D0',
  },
  skipButton: {
    backgroundColor: '',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#C3C3C3',
    width: 100,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
   
  },
  skipText: {
    fontSize: 16,
    color: '',
    fontWeight: '500',
  },

  

});

export default Question8;
