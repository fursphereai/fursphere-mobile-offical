import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, Image, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import RNPickerSelect from 'react-native-picker-select';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';

const { width } = Dimensions.get('window');

export default function Step3() {
  const router = useRouter();
  const { updatePetProfile } = usePetProfile();

  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('');
  const [selectedGender, setSelectedGender] = useState<string | null>(null);
  const [selectedSpay, setSelectedSpay] = useState<string | null>(null);

  const { formData } = useLocalSearchParams();
  const parsedFormData = formData ? JSON.parse(formData as string) : {};

  const gender = [
    { id: 1, label: 'Male', icon: require('../../assets/form/Male.png') },
    { id: 2, label: 'Female', icon: require('../../assets/form/Female.png') },
    { id: 3, label: 'Not Sure', icon: require('../../assets/form/notsure.png') },
  ];
  const spay = [
    { id: 1, label: 'Yes', icon: require('../../assets/form/yes.png') },
    { id: 2, label: 'No', icon: require('../../assets/form/no.png') },
    { id: 3, label: 'Not Sure', icon: require('../../assets/form/notsure.png') },
  ];

  const onSubmit = () => {
    // updatePetProfile({ gender: selectedGender, spayed: selectedSpay, weight: weight + unit });
    const updatedFormData = { ...parsedFormData, gender: selectedGender, spayed: selectedSpay, weight: weight + unit };
    console.log('测试updatedFormData', updatedFormData);
    router.push({
      pathname: '/pet-form/step4',
      params: {
        formData: JSON.stringify(updatedFormData)
      }
    });
  };

  // 2nd dropdown function to make value selected different from label('Yes' --> 'spayed')
  const handleOptionPress = (option: { label: string }) => {
    if (option.label === "Yes") {
      setSelectedSpay("spayed");
    } else if (option.label === 'No') {
      setSelectedSpay("non-spayed");
    } else {
      setSelectedSpay("not sure");
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={30} color="#D0D0D0" />
        </TouchableOpacity>
        <Text style={styles.stepText}>3/4</Text>
      </View>

      <Text style={styles.title}>What's gender?</Text>
      <View style={styles.optionsContainer}>
        {gender.map(option => (
          <TouchableOpacity
            key={option.id}
            style={styles.optionWrapper}
            onPress={() => setSelectedGender(option.label)}
          >
            <View
              style={[
                styles.optionContainer,
                selectedGender === option.label && styles.selectedOption
              ]}
            >
              <Image source={option.icon} style={styles.icon} resizeMode="contain" />
            </View>
            <Text style={[
              styles.optionLabel,
              selectedGender === option.label && styles.selectedLabel
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.title}>Is spayed/neutered?</Text>
      <View style={styles.optionsContainer}>
        {spay.map(option => (
          <TouchableOpacity
            key={option.id}
            style={styles.optionWrapper}
            onPress={() => handleOptionPress(option)}
          >
            <View
              style={[
                styles.optionContainer,
                selectedSpay === 'spayed' && option.label === 'Yes' && styles.selectedOption,
                selectedSpay === 'non-spayed' && option.label === 'No' && styles.selectedOption,
                selectedSpay === 'not sure' && option.label === 'Not Sure' && styles.selectedOption,
              ]}
            >
              <Image source={option.icon} style={styles.icon} resizeMode="contain" />
            </View>
            <Text style={[
              styles.optionLabel,
              selectedSpay === 'spayed' && option.label === 'Yes' && styles.selectedLabel,
              selectedSpay === 'non-spayed' && option.label === 'No' && styles.selectedLabel,
              selectedSpay === 'not sure' && option.label === 'Not Sure' && styles.selectedLabel,
            ]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.title}>What's weight?</Text>
      <View style={styles.weightContainer}>
        <TextInput
          style={styles.input}
          placeholder="Type Number"
          value={weight}
          onChangeText={setWeight}
        />
        <RNPickerSelect
          placeholder={{ label: "", value: null }}
          onValueChange={setUnit}
          items={[
            { label: 'lb', value: 'lb' },
            { label: 'g', value: 'g' },
            { label: 'kg', value: 'kg' },
          ]}
          style={pickerSelectStyles}
          Icon={() => (
            <FontAwesomeIcon
              size={30}
              color={'#D0D0D0'}
              style={{ paddingTop: 20, paddingRight: 15 }}
              name="chevron-down"
            />
          )}
        />
      </View>

      <TouchableOpacity style={styles.nextButton} onPress={onSubmit}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    backgroundColor: '#E8E8E8',
    borderColor: '#E8E8E8',
    borderRadius: 40,
    width: 120,
    height: 70,
    marginLeft: 'auto',
    color: '#5676CFA3',
    fontSize: 20,
    paddingLeft: 20,
  },
  placeholder: {
    color: '#D0D0D0',
    fontSize: 20,
    fontWeight: 'bold',
    paddingLeft: 10,
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 0.5,
    borderColor: 'purple',
    borderRadius: 8,
    color: 'black',
    paddingRight: 30,
  }
});

const styles = StyleSheet.create({
    optionsContainer: {
        marginTop: 30,
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'row',
       
    },
    optionContainer: {
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 20,
        backgroundColor: '#EAEAEA',
        borderRadius: 50,
        width: 70,
        height: 70,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
        elevation: 1,
        },
    optionWrapper: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    icon: {
        width: 50,
        height: 50,
    },
    selectedOption: {
    
        backgroundColor: '#C0C0C0',
        
       
    },
    selectedLabel: {
        color: '#5A78F0',
        fontWeight: 'bold',
      },
    optionLabel: {
        marginTop: 10,
        color: '#5A78F0',
        fontSize: 16,
      },
    
    weightContainer: {
    
        marginTop: 30,
        flexDirection: 'row',
        marginHorizontal: 135,
      
    },
    
    
      input: {
        backgroundColor: '#E8E8E8',
        borderColor: '#E8E8E8',
        borderRadius : 40,
        width: 210,
        height: 70,
        paddingLeft: 30,
        fontSize: 20,
    
      },
    
    
      dropdownContainer: {
       
        backgroundColor: '#E8E8E8',
        borderColor: '#E8E8E8',
        borderWidth: 0,
        borderRadius: 25,
        width: 280,
        // zIndex: 1000,
        shadowColor: 'red',
      
      },
    
      listItemLabel: {
        color: '#D0D0D0',
        fontSize: 20, 
    
      },
    
    
      selectedText : {
        color: '#D0D0D0',
        fontSize: 20, 
        paddingLeft: 10
      },
    
      selectedItemLabel: {
        color: '#D0D0D0',
        fontSize: 20, 
       
      },
      selectedItemContainer: {
    
     
      },
      container: {
        flex: 1,
        alignItems: 'center',
        backgroundColor: '#FFFDF9'
      },
    
      topBar: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: 70,
        padding: 10,
        width: '90%'
      },
      backButton: {
    
      },
      stepText: {
        fontSize: 20,
        color: '#D0D0D0',
        fontWeight: 'bold',
    
      },
    
      title: {
        fontSize: 24,
        marginTop: 30,
        color: '#715A44',
      },
    
      placeholderStyle: {
        fontSize: 10,
      },
      selectedTextStyle: {
        fontSize: 16,
      },
      iconStyle: {
        width: 20,
        height: 20,
      },
      inputSearchStyle: {
        height: 40,
        fontSize: 16,
      },
      nextButton: {
        marginTop: 70,
        height: 50,
        width: 250,
        borderRadius: 40,
        backgroundColor: '#5676CF',
        justifyContent: 'center',
        alignItems: 'center'
      },
      buttonText: {
        color: 'white',
        fontSize: 22,
      },
    });