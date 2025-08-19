import { StyleSheet, Button, Image, Text, View, TextInput, TouchableOpacity, Alert, Easing, Animated, useWindowDimensions } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import React, { useState, useEffect, useContext, useRef } from 'react';

import { useRouter } from 'expo-router';
import { sendLoginCode, verifyLoginCode } from '../utils/supabaseAuth';
import { useUser } from '../../context/UserContext';
import { usePetProfile } from '@/context/PetProfileContext';

import { MaterialIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
WebBrowser.maybeCompleteAuthSession();


export default function LoginScreen() {
  const { user, setUser } = useUser();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const { width, height } = useWindowDimensions();
  const translateY = useRef(new Animated.Value(-100)).current; // Start above the screen
  const scale = useRef(new Animated.Value(1)).current;    
  const imageOpacity = useRef(new Animated.Value(0)).current;
  const imageOpacity2 = useRef(new Animated.Value(0)).current;
  const [showInput, setShowInput] = useState(false);
  const { petProfile, setPetProfile, addPetProfile } = usePetProfile();
  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    // Drop the ball
    Animated.sequence([
      Animated.timing(translateY, {
        toValue: height / 2.5, // Drop to about 1/3 down the screen
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      // Expand the ball into a big arc
      Animated.timing(scale, {
        toValue: 6, // Make it huge to cover the bottom
        duration: 700,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
        // After arc animation, fade in the image
        Animated.timing(imageOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }).start(() => {
            // Fade in third image
            Animated.timing(imageOpacity2, {
              toValue: 1,
              duration: 600,
              useNativeDriver: true,
            }).start();
          });
      });
  }, []);

  // useEffect(() => {
  //     console.log('user', user);
  //     router.push('/mbti/questions/question1');
  //     console.log('user', user);
    
  // }, []);


  const inputOpacity = useRef(new Animated.Value(0)).current;

    useEffect(() => {
    if (showInput) {
        Animated.timing(inputOpacity, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
        }).start();
    }
    }, [showInput]);


  const handleLogin = async () => {
    if (!email) {
        Alert.alert('Error', 'Please enter your email');
        return;
      }
    if (!code) {
        Alert.alert('Error', 'Please enter your code');
        return;
      }

    try {
    const data = await verifyLoginCode(email, code);
 
    
    setUser({ id: data.user?.id || '', name: email, email: email });
    router.push('/loading/loading');
   
    console.log('user', user);
    
    } catch (error) {
    Alert.alert('Error', error instanceof Error ? error.message : 'Invalid code');
    } 
  };

  useEffect(() => {
    if (user) {
      console.log('User is set, navigating to (tabs)');
      router.push('/(tabs)');
    }
  }, [user]);

  const handleSendCode = async () => {
    if (!email) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }
    try {
      await sendLoginCode(email);
      

      Alert.alert('Success', 'Check your email for the login code!');
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to send code');
    }
  };

  return (
    <View style={styles.container}>
      
       <Animated.View
        style={[
          styles.ball,
          {
            transform: [
              { translateY },
              { scale },
            ],
          },
        ]}
        
      />
      
      <Animated.Image
        source={require('../../assets/login/login.png')} // or { uri: '...' }
        style={[
            styles.image,
            { opacity: imageOpacity }
        ]}
        />
        <Animated.Text
        style={[styles.logintitle, { opacity: imageOpacity2 }]}
        >
        Welcome to 
        <Text style={{ fontFamily: 'Ubuntu', fontSize: 24, fontWeight: '600', color: '#5777D0' }}> Fursphere</Text>
        </Animated.Text>
        <Animated.Text
        style={[styles.logintitle2, { opacity: imageOpacity2 }]}
        >
       a planet just for pets!
        </Animated.Text>
       <Animated.Image
        source={require('../../assets/login/login-logo.png')} // or { uri: '...' }
        style={[
            styles.imagelogo,
            { opacity: imageOpacity2 }
        ]}
        />
       
       {!showInput && (
       
       <TouchableOpacity 
         style={[
            styles.imagepawcontainer,
            { opacity: imageOpacity2 }
        ]}
         onPress={() => setShowInput(true)}>
        <Animated.Image 
        source={require('../../assets/login/login-paw.png')} 
         style={[
            styles.imagepaw,
            { opacity: imageOpacity2 }
        ]}
        />

            

        <Animated.Text
        style={[styles.logintext, { opacity: imageOpacity2 }]}
        >
        Tap to onboard
        </Animated.Text>
        </TouchableOpacity>

       )}
        
        
      
      
    {showInput && (
    <Animated.View style={{ opacity: inputOpacity }}>

      <TouchableOpacity style={styles.loginButton}>
        <Text style={styles.loginButtonText}>Login & get started!</Text>
      </TouchableOpacity> 

      <TextInput
        style={styles.emailinput}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
        returnKeyType="next"
      />
   
     
    <View style={styles.sendcodecontainer}>
    <TouchableOpacity
        style={styles.sendbutton}
        onPress={handleSendCode}
    >
        <Text style={styles.sendbuttontext}>Send Code</Text>
    </TouchableOpacity>
      <TextInput
        style={styles.passwordinput}
        placeholder="Enter 6-digit code"
        value={code}
        onChangeText={setCode}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
      />
    </View>

    <TouchableOpacity style={styles.loginButton2} onPress={handleLogin}>
      <Text style={styles.loginButtonText2}>Login</Text>
      <MaterialIcons name="arrow-forward-ios" size={20} color="white" style={{ marginLeft: 5 }} />
    </TouchableOpacity>
   

      
     
    </Animated.View>
    )}
    </View> 
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
  },
  ball: {
    position: 'absolute',
    top: 300,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#384E97',// Use a gradient lib or just a color
    // backgroundColor: '#4A6CF7', // fallback solid color
  },
  image: {
    position: 'absolute',
    top: 300, // Adjust as needed
    width: 500, // Adjust as needed
    height: 200, // Adjust as needed
    alignSelf: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  imagelogo: {
    position: 'absolute',
    top: 120, // Adjust as needed
    width: 80, // Adjust as needed
    height: 80, // Adjust as needed
    alignSelf: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  imagepawcontainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  imagepaw: {
    position: 'absolute',
    top: 600, // Adjust as needed
    width: 100, // Adjust as needed
    height: 100, // Adjust as needed
    alignSelf: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  
  },

  logintitle: {
    position: 'absolute',
    top: 220, // Adjust as needed
    width: '100%', // Adjust as needed
    height: 100, // Adjust as needed
    fontFamily: 'Ubuntu',
    fontSize: 24,
    fontWeight: '600',
    color: '#101828',
    textAlign: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  logintitle2: {
    position: 'absolute',
    top: 260, // Adjust as needed
    width: '100%', // Adjust as needed
    height: 100, // Adjust as needed
    fontFamily: 'Inter',
    fontSize: 14,
    fontWeight: '400',
    color: '#27355D',
    textAlign: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  logintext: {
    position: 'absolute',
    top: 700, // Adjust as needed\\
    width: '100%', // Adjust as needed
    height: 100, // Adjust as needed
    fontSize: 16,
    fontWeight: '400',
    color: '#F5F5F5',
    textAlign: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  emailinput: {
    top: 100,
    width: 350,
    height: 45,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 22.5,
    borderColor: '#27355D',
    borderWidth: 1,
  },
  sendcodecontainer: {
    position: 'absolute',
    top: 160,
    left: 0,
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: 350,
  },
  passwordinput: {
    width: 230,
    height: 45,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 22.5,
    borderColor: '#27355D',
    borderWidth: 1,
    
  },
  sendbutton: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    width: 110,
    height: 45,
    backgroundColor: '#5777D0',
    borderRadius: 22.5,
  },
  sendbuttontext: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    width: '100%',
    textAlign: 'center',
  },
  loginButton: {
    position: 'absolute',
    marginTop: 50,
    width: 350,
    height: 50,
    fontSize: 16,
    fontFamily: 'Ubuntu',
    justifyContent: 'center',
    alignItems: 'center',

  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  loginButton2: {
    position: 'absolute',
    marginTop: 300,
    width: 350,
    height: 45,
    fontSize: 16,
    fontFamily: 'Ubuntu',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',


  },
  loginButtonText2: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});