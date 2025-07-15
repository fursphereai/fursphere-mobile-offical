import { Slider } from '@miblanchard/react-native-slider';
import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

interface SurveyData {
  personality_and_behavior: {
    Decision_Making: {
      toy_out_of_reach: string;
    };
  };
}

interface Page14Props {
  handleNext: () => void;
  handleBack: () => void;
  handleSkip: () => void;
  surveyData: SurveyData;
  updateAnswer: (
    category: keyof SurveyData,
    subCategory: string,
    field: string,
    value: string
  ) => void;
}

const { width } = Dimensions.get('window');

const Page14: React.FC<Page14Props> = ({
  handleNext,
  handleBack,
  handleSkip,
  surveyData,
  updateAnswer
}) => {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [selectedOption, setSelectedOption] = useState(
    surveyData.personality_and_behavior.Decision_Making.toy_out_of_reach || '5'
  );

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handleSelect = (val: number | number[]) => {
    const num = Array.isArray(val) ? val[0] : val;
    Haptics.selectionAsync();
    setSelectedOption(num.toString());
    updateAnswer(
      'personality_and_behavior',
      'Decision_Making',
      'toy_out_of_reach',
      num.toString()
    );
  };

  const isNextEnabled = selectedOption !== '5';

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <Text style={styles.question}>
        If you intentionally place your pet's desired toy or treat out of reach, how will they react?
      </Text>

      <View style={styles.guideLine} />

      <Slider
        value={parseInt(selectedOption)}
        minimumValue={1}
        maximumValue={9}
        step={1}
        onValueChange={handleSelect}
        thumbStyle={styles.thumbOuter}
        renderThumbComponent={() => <View style={styles.thumbInner} />}
        trackStyle={styles.track}
        containerStyle={styles.sliderContainer}
        renderTrackMarkComponent={() => (
          <LinearGradient
            colors={['#F5F5F5', '#F5F5F5', '#FFC542', '#5777D0', '#F5F5F5']}
            locations={[0, 0.5 - 1 / 16, 0.5, 0.5 + 1 / 16, 1]}
            style={styles.gradientTrack}
          />
        )}
      />

      <View style={styles.labelsRow}>
        <Text style={styles.labelText}>🤔 Keep trying</Text>
        <Text style={styles.labelText}>🙂‍ Give up</Text>
      </View>

      <View style={styles.buttonsRow}>
        <TouchableOpacity style={[styles.navBtn, styles.backBtn]} onPress={handleBack}>
          <Text style={styles.navTxt}>Previous</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.navBtn, { backgroundColor: isNextEnabled ? '#5777D0' : '#C3C3C3' }]}
          onPress={() => isNextEnabled && handleNext()}
          disabled={!isNextEnabled}
        >
          <Text style={styles.navTxt}>Next</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default Page14;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF9',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
  },
  question: {
    fontSize: 18,
    color: '#101828',
    textAlign: 'center',
    marginBottom: 32,
  },
  guideLine: {
    position: 'absolute',
    top: '46.5%',
    width: 2,
    height: 36,
    backgroundColor: 'black',
    zIndex: 1,
  },
  sliderContainer: {
    width: width * 0.9,
    height: 40,
    marginBottom: 16,
  },
  track: {
    height: 8,
    borderRadius: 4,
    backgroundColor: 'transparent',
  },
  gradientTrack: {
    position: 'absolute',
    width: '100%',
    height: 8,
    borderRadius: 4,
  },
  thumbOuter: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#D1D7EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  thumbInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#5777D0',
  },
  labelsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.9,
    paddingHorizontal: 10,
    marginTop: 4,
  },
  labelText: {
    fontSize: 14,
    color: '#717680',
  },
  buttonsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: width * 0.9,
    marginTop: 40,
  },
  navBtn: {
    width: 132,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backBtn: {
    backgroundColor: '#D1D7EF',
  },
  navTxt: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  skipText: {
    color: '#5777D0',
    marginTop: 16,
    fontSize: 16,
  },
});
