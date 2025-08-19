import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { useForm } from 'react-hook-form';
// import * as ImagePicker from 'expo-image-picker';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { usePetProfile } from '../../context/PetProfileContext';
import { supabase } from '../utils/supabaseClient';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';

export default function Step1() {
  const router = useRouter();
  const { resetPetProfile, addPetProfile, setPetProfile } = usePetProfile();

  const { control, handleSubmit } = useForm();
  const [photo, setPhoto] = useState<string | null>(null);
  const [photoResult, setPhotoResult] = useState<any>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const colors = ['#FFC0CB', '#FFFFE0', '#FFB6C1', '#90EE90', '#ADD8E6', '#E0FFFF', '#F0E68C', '#D3D3D3'];
  const [uploading, setUploading] = useState(false);

  const formData = JSON.stringify({
    photo: photo || '',
  });
  console.log('测试formData', formData);
  
  // upload photo
//   const handleChoosePhoto = async () => {
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== 'granted') {
//       alert('Sorry, we need camera roll permissions to make this work!');
//       return;
//     }

//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: false,
//       aspect: [4, 3],
//       quality: 0.7,
//       base64: true, 
//     });
   
//     if (!result.canceled && result.assets && result.assets.length > 0) {
//       setPhoto(result.assets[0].uri);
//       setPhotoResult(result);
//     }
//   };

const handleChoosePhoto = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      alert('Sorry, we need camera roll permissions!');
      return;
    }
  
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
  
    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      const uri = asset.uri;
      console.log('测试uri', uri);


      const base64 = await FileSystem.readAsStringAsync(uri, { encoding: FileSystem.EncodingType.Base64 });
      const contentType = asset.mimeType || 'image/jpeg';
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.jpg`;
      try {
        // THIS is the correct way in Expo/React Native:
        // const response = await fetch(uri);
        // const blob = await response.blob();
        // console.log('Blob size:', blob.size);
  
        // Upload to Supabase Storage
        const { data, error } = await supabase.storage
        .from('pet-photos')
        .upload(fileName, `data:${contentType};base64,${base64}`, {
          contentType,
          upsert: false,
        });

        console.log('测试data', data);
  
        if (error) {
          alert('Upload failed: ' + error.message);
          return;
        }
  
        // Get public URL
        const { data: publicUrlData } = supabase
          .storage
          .from('pet-photos')
          .getPublicUrl(fileName);
        console.log('测试publicUrlData', publicUrlData);
  
        if (publicUrlData?.publicUrl) {
          setPhoto(publicUrlData.publicUrl);
        } else {
          alert('Could not get public URL');
        }
      } catch (e) {
        alert('Failed to process image: ' + e.message);
      }
    }
  };

  const handleColorSelect = (color: string) => {
    setSelectedColor(color);
  };

  const onSubmit = () => {
    // Save the form data to context or pass to next step
    // You can use addPetProfile or setPetProfile depending on your context logic
    // addPetProfile({
    //   id: '1',
    //   name: '', // Will be filled in next steps
    //   photo: photo || '',
    //   species: '',
    //   breed: '',
    //   gender: '',
   
    // });
    router.push({
      pathname: '/pet-form/step2',
      params: {
        formData: formData
      }
    });
  };

  return (
    <View style={styles.container}> 
      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => { resetPetProfile(); router.back(); }} style={styles.backButton}>
          <Ionicons name="arrow-back" size={30} color="#D0D0D0" />
        </TouchableOpacity>
        <Text style={styles.welcome}>Welcome to the family!</Text>
        <Text style={styles.stepText}>1/4</Text>
      </View>

      <Text style={styles.title}>Upload a profile photo!</Text>

      <TouchableOpacity onPress={handleChoosePhoto} style={styles.photoUploadContainer}>
        {photo ? (
          <Image
            source={{ uri: photo }}
            style={styles.photo}
          />
        ) : (
          <Text style={styles.photoPlaceholderText}>+</Text>
        )}
      </TouchableOpacity>

      <Text style={styles.title}>Select a color</Text>

      <View style={styles.colorPickerContainer}>
        {colors.map(color => (
          <TouchableOpacity
            key={color}
            style={[
              styles.colorOption,
              { backgroundColor: color, borderWidth: selectedColor === color ? 3 : 0 }
            ]}
            onPress={() => handleColorSelect(color)}
          />
        ))}
      </View>
      <TouchableOpacity style={styles.nextButton} onPress={handleSubmit(onSubmit)}>
        <Text style={styles.buttonText}>Next</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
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
    fontWeight: '600',
  },
  welcome: {
    fontSize: 14,
    fontWeight: 'bold',
    color : '#FFCC56',
  },
  title: {
    fontSize: 24,
    marginTop: 30,
    color: '#715A44',
  },
  photoUploadContainer: {
    marginTop: 40,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#E8E8E8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  photo: {
    width: 150,
    height: 150,
    borderRadius: 75,
  },
  photoPlaceholderText : {
    fontSize: 100,
    color: 'white'
  },
  colorPickerContainer: {
    marginTop: 15,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  colorOption: {
    width: 60, 
    height: 60,
    borderRadius: 30,
    marginTop: 10,
    marginBottom: 10,
    marginLeft: 20,
    marginRight: 20
  },
  nextButton: {
    marginTop: 30,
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