import { useSurvey } from '@/context/SurveryContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Dimensions,
  FlatList,
  Modal,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const router = useRouter();

const ageOptions = [
  'Not Sure', '0-4 months', '4-8 months', '8-12 months', '1 year',
  '2 years', '3 years', '4 years', '5 years', '6 years',
  '7 years', '8 years', '9 years', '10 years', '11 years',
  '12 years', '13 years', '14 years', '15 years', '16 years',
  '17 years', '18 years', '19 years', '20+ years',
];

const Age: React.FC = () => {
  const navigation = useNavigation();
  const [ageIndex, setAgeIndex] = useState<number | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const { updateSurveyData, surveyData } = useSurvey();

  const handleAgeChange = (index: number) => {
    setAgeIndex(index);
    console.log('ageIndex', index);
    updateSurveyData('pet_info', null, 'PetAge', ageOptions[index]);
    setModalVisible(false);
  };

  const handleNext = () => {
    if (ageIndex === null) {
      // 可提示
      return;
    }
    router.push('/mbti/basic_info/name_photo');
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <View style={styles.progressBar}>
          <View style={styles.progress} />
          <View style={styles.dot1}><View style={styles.dot1Center} /></View>
          <View style={styles.dot2}><View style={styles.dot2Center} /></View>
        </View>
        <Text style={styles.progressText}>3/16</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>How old is he/she?</Text>
        <View style={styles.pickerRow}>
          <TouchableOpacity
            style={styles.dropdown}
            onPress={() => setModalVisible(true)}
          >
            <Text style={ageIndex !== null ? styles.dropdownText : styles.dropdownPlaceholder}>
              {ageIndex !== null ? ageOptions[ageIndex] : 'Select age'}
            </Text>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </TouchableOpacity>
        </View>
      </ScrollView>

      <View style={styles.buttonRow}>
        <TouchableOpacity style={[styles.button, styles.backButton]} onPress={handleBack}>
          <Ionicons name="chevron-back" size={24} color="white" />
        </TouchableOpacity>
        <TouchableOpacity style={[styles.button, styles.nextButton]} onPress={handleNext}>
          <Ionicons name="chevron-forward" size={24} color="white" />
        </TouchableOpacity>
      </View>

      <Modal transparent animationType="slide" visible={modalVisible}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <FlatList
              data={ageOptions}
              keyExtractor={(item) => item}
              renderItem={({ item, index }) => (
                <Pressable
                  style={styles.modalItem}
                  onPress={() => handleAgeChange(index)}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </Pressable>
              )}
            />
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#ffffff' },
  scrollContainer: { paddingTop: 24, paddingBottom: 140 },
  progressBarContainer: {
    width: '100%', height: 40, backgroundColor: '#EEF1FA',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center',
  },
  progressBar: {
    width: '70%', height: 10, borderRadius: 12,
    backgroundColor: '#D1D7EF', position: 'relative',
  },
  progress: { width: '18.75%', height: 10, borderRadius: 12, backgroundColor: '#5777D0' },
  dot1: {
    width: 10, height: 10, borderRadius: 5, backgroundColor: '#27355D',
    position: 'absolute', left: '31.25%', alignItems: 'center', justifyContent: 'center',
  },
  dot1Center: { width:4, height:4, borderRadius:2, backgroundColor:'white' },
  dot2: {
    width:10, height:10, borderRadius:5, backgroundColor:'#FFC542',
    position:'absolute', left:'56.25%', alignItems:'center', justifyContent:'center',
  },
  dot2Center: { width:4, height:4, borderRadius:2, backgroundColor:'white' },
  progressText: { marginLeft: 20, fontSize:13, fontWeight:'400' },
  title: { fontSize:16, color:'#101828', marginLeft:24, marginBottom:16, marginTop: 12},
  pickerRow: {
    flexDirection:'row', justifyContent:'space-between',
    marginHorizontal:24,
  },
  dropdown: {
    width: 240, flexDirection:'row', alignItems:'center', justifyContent:'space-between',
    borderWidth:1, borderColor:'#CBD5E1', borderRadius:22,
    height:44, paddingHorizontal:16, backgroundColor:'#fff',
  },
  dropdownText: { fontSize:16, color:'#1E293B' },
  dropdownPlaceholder: { fontSize:16, color:'#94A3B8' },
  buttonRow: {
    flexDirection:'row', justifyContent:'space-between',
    position:'absolute', bottom:40, left:32, right:32,
  },
  button: { width:48, height:48, borderRadius:24, alignItems:'center', justifyContent:'center' },
  backButton: { backgroundColor:'#D1D7EF' },
  nextButton: { backgroundColor:'#5777D0' },
  modalOverlay: { flex:1, backgroundColor:'rgba(0,0,0,0.3)', justifyContent:'flex-end' },
  modalContainer: {
    backgroundColor:'#fff', padding:20,
    borderTopLeftRadius:16, borderTopRightRadius:16,
    maxHeight:'50%',
  },
  modalItem: {
    paddingVertical:14, borderBottomWidth:1, borderBottomColor:'#f1f5f9',
  },
  modalItemText: { fontSize:16, color:'#1E293B' },
});

export default Age;

