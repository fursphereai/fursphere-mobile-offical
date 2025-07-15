import * as Haptics from 'expo-haptics';
import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface SurveyData {  }
interface Page6Props {
  handleNext: () => void;
}

export default function Page6({ handleNext }: Page6Props) {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, []);

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsLoading(true);
    handleNext();
  };

  return (
    <Animated.View style={[styles.container, { opacity: fadeAnim }]}>
      <View style={styles.content}>
        <Text style={styles.introText}>This test has two parts.</Text>
        <Text style={styles.partText}>Part 2</Text>
        <Text style={styles.heading}>Behavioral Quiz</Text>

        <Image
          source={require('../../../assets/images/part2-cat-dog.png')}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.description}>
          Your pet's daily behaviors and habits reflect its unique MBTI personality.
        </Text>
      </View>

      <View style={styles.buttonWrapper}>
        <TouchableOpacity
          onPress={handlePress}
          style={[styles.button, isLoading && styles.disabledButton]}
          disabled={isLoading}
        >
          <Text style={styles.buttonText}>{isLoading ? 'Loading...' : 'Let’s go'}</Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const screenHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF9',
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    alignItems: 'center',
    marginTop: 40,
  },
  introText: {
    fontSize: 14,
    color: '#C3C3C3',
    marginBottom: 20,
  },
  partText: {
    fontSize: 20,
    color: '#5777D0',
    fontWeight: '600',
    marginBottom: 4,
  },
  heading: {
    fontSize: 32,
    color: '#27355D',
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },
  image: {
    width: 220,
    height: 180,
    marginBottom: 40,
  },
  description: {
    fontSize: 14,
    color: '#27355D',
    textAlign: 'center',
    maxWidth: 300,
    lineHeight: 18,
  },
  buttonWrapper: {
    position: 'absolute',
    bottom: screenHeight * 0.08,
    width: '100%',
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#5777D0',
    borderRadius: 24,
    width: 200,
    height: 52,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
  },
  disabledButton: {
    opacity: 0.7,
  },
});

