import { router } from 'expo-router';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SurveyData {
  user_info: {
    name: string;
    email: string;
    ip: string;
    mbti: string;
  };
  pet_info: {
    PetSpecies: string;
    PetBreed: string;
    PetGender: string;
    PetSex: string;
    PetAge: string;
    PetName: string;
    PetPhoto: string;
  };
  personality_and_behavior: {
    Energy_Socialization: {
      seek_attention: string;
      interact_with_toys: string;
      stranger_enter_territory: string;
    };
    Routin_Curiosity: {
      prefer_routine: string;
      friend_visit_behaviors: string;
      fur_care_7days: string;
    };
    Decision_Making: {
      react_when_sad: string;
      toy_out_of_reach: string;
      react_new_friend: string;
    };
    Structure_Spontaneity: {
      react_new_environment: string;
      respond_to_scold: string;
      follow_commands: string;
    };
  };
}

const surveyData: SurveyData = {
  user_info: {
    name: '',
    email: '',
    ip: '',
    mbti: '',
  },
  pet_info: {
    PetSpecies: '',
    PetBreed: '',
    PetGender: '',
    PetSex: '',
    PetAge: '',
    PetName: '',
    PetPhoto: '',
  },
  personality_and_behavior: {
    Energy_Socialization: {
      seek_attention: '',
      interact_with_toys: '',
      stranger_enter_territory: '',
    },
    Routin_Curiosity: {
      prefer_routine: '',
      friend_visit_behaviors: '',
      fur_care_7days: '',
    },
    Decision_Making: {
      react_when_sad: '',
      toy_out_of_reach: '',
      react_new_friend: '',
    },
    Structure_Spontaneity: {
      react_new_environment: '',
      respond_to_scold: '',
      follow_commands: '',
    },
  }
}



const handleNext = () => {
  router.push({ pathname: '/mbti/part1/page2', params: { surveyData: JSON.stringify(surveyData) } })
}

export default function Page1() {
  return (
    <View style={styles.container}>
      <View style={styles.innerContainer}>
        <Text style={styles.labelSmall}>This test has two parts.</Text>
        <Text style={styles.labelMedium}>Part 1</Text>
        <Text style={styles.labelLarge}>Basic Info</Text>

        <Image
          source={require('../../../assets/images/cat_dog.png')}
          style={styles.image}
          resizeMode="contain"
        />

        <Text style={styles.description}>
          Your pet’s species, breed, age, and gender, which play a crucial role in shaping their personality.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
          <Text style={styles.buttonText}>Let’s go</Text>
          <Text style={styles.arrow}>{'>'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const screenHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  innerContainer: {
    alignItems: 'center',
    marginTop: 40,
  },
  labelSmall: {
    fontSize: 14,
    color: '#C3C3C3',
    marginBottom: 20,
  },
  labelMedium: {
    fontSize: 20,
    color: '#5777D0',
    fontWeight: '600',
    marginBottom: 4,
  },
  labelLarge: {
    fontSize: 32,
    color: '#27355D',
    fontWeight: '600',
    marginBottom: 10,
  },
  image: {
    width: 320,
    height: 320,
    marginTop: 8,
  },
  description: {
    fontSize: 14,
    color: '#27355D',
    textAlign: 'center',
    maxWidth: 300,
    marginTop: 12,
  },
  buttonContainer: {
    height: screenHeight * 0.2,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 48,
  },
  nextButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: 150,
    height: 44,
    backgroundColor: '#5777D0',
    borderRadius: 22,
  },
  buttonText: {
    fontSize: 16,
    color: 'white',
    fontWeight: '600',
  },
  arrow: {
    fontSize: 20,
    color: 'white',
    marginLeft: 8,
    marginBottom: 2,
  },
});
