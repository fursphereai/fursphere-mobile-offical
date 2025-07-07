import React, { useState, useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Dimensions, TextInput } from 'react-native';
import { useForm } from 'react-hook-form';
import { Ionicons } from '@expo/vector-icons';
import RNPickerSelect from 'react-native-picker-select';
import FontAwesomeIcon from 'react-native-vector-icons/FontAwesome';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';
// import { userContext } from '../../userauth';

const { width } = Dimensions.get('window');

export default function Step4() {
  const router = useRouter();
  const { updatePetProfile } = usePetProfile();
  const { control, handleSubmit } = useForm();

  const [arrivetime, setArrivetime] = useState(new Date());
  const [birthday, setBirthday] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [showArrivePicker, setShowArrivePicker] = useState(false);

  // If you need userId, you can get it like this:
  // const { userId } = useContext(userContext);

  const onChangeBirthday = (event: any, selectedDate: any) => {
    setShowPicker(false);
    if (selectedDate) setBirthday(selectedDate);
  };
  const onChangeArrive = (event: any, selectedDate: any) => {
    setShowArrivePicker(false);
    if (selectedDate) setArrivetime(selectedDate);
  };

  const onSubmit = () => {
    // updatePetProfile({ birthday, arrivetime });
    router.replace('/(tabs)/pets'); // or your main app route
  };

  return (
    <View style={styles.container}>
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={30} color="#D0D0D0" />
        </TouchableOpacity>
        <Text style={styles.stepText}>4/4</Text>
      </View>

      <Text style={styles.title}>What's birthday?</Text>
      <View style={styles.dropdowncontainer}>
        <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.input}>
          <Text>{birthday.toDateString()}</Text>
        </TouchableOpacity>
        {showPicker && (
          <DateTimePicker
            value={birthday}
            mode="date"
            display="default"
            onChange={onChangeBirthday}
          />
        )}
      </View>

      <Text style={styles.title}>When did arrive home?</Text>
      <View style={styles.dropdowncontainer}>
        <TouchableOpacity onPress={() => setShowArrivePicker(true)} style={styles.input}>
          <Text>{arrivetime.toDateString()}</Text>
        </TouchableOpacity>
        {showArrivePicker && (
          <DateTimePicker
            value={arrivetime}
            mode="date"
            display="default"
            onChange={onChangeArrive}
          />
        )}
      </View>

      <TouchableOpacity style={styles.nextButton} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Finished!</Text>
      </TouchableOpacity>
    </View>
  );
}

const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    backgroundColor: '#E8E8E8',
    borderColor: '#E8E8E8',
    borderRadius: 40,
    width: 280,
    height: 70,
    color: 'black',
    fontSize: 20,
    paddingLeft: 20,
  },
  placeholder: {
    color: '#D0D0D0',
    fontSize: 20,
    paddingLeft: 20,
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
  inputContainer: {
    marginTop: 30,
    justifyContent: 'center',
    alignItems: 'center'
  },
  input: {
    backgroundColor: '#E8E8E8',
    borderColor: '#E8E8E8',
    borderRadius: 40,
    width: 280,
    height: 70,
    paddingLeft: 30,
    fontSize: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dropdowncontainer: {
    marginTop: 30,
    justifyContent: 'center',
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
  backButton: {},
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
  nextButton: {
    marginTop: 10,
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