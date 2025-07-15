import { StyleSheet, Button, Image, Text, View, TextInput, TouchableOpacity, Alert, Easing, Animated, useWindowDimensions } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import React, { useState, useEffect, useContext, useRef } from 'react';
import { makeRedirectUri } from 'expo-auth-session';
import { useRouter } from 'expo-router';
import { sendLoginCode, verifyLoginCode } from '../utils/supabaseAuth';
import { useUser } from '../../context/UserContext';
import { usePetProfile } from '@/context/PetProfileContext';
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
  const { petProfile } = usePetProfile();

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
        await verifyLoginCode(email, code);
        setUser({ id: email, name: email });
        console.log('User set:', user);
        if (petProfile.length === 0) {
          router.push('/pet-form/step0');
        } else {
          Alert.alert('Success', 'You are now logged in!');
          router.push('/(tabs)');
        }
      } catch (error) {
        Alert.alert('Error', error instanceof Error ? error.message : 'Invalid code');
      }
    };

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
        Welcome to Fursphere!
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

      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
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
    top: 250,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#4A6CF7',// Use a gradient lib or just a color
    // backgroundColor: '#4A6CF7', // fallback solid color
  },
  image: {
    position: 'absolute',
    top: 250, // Adjust as needed
    width: 500, // Adjust as needed
    height: 200, // Adjust as needed
    alignSelf: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  imagelogo: {
    position: 'absolute',
    top: 100, // Adjust as needed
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
    top: 200, // Adjust as needed
    width: '100%', // Adjust as needed
    height: 100, // Adjust as needed
    fontSize: 24,
    fontWeight: '500',
    color: 'black',
    textAlign: 'center',
    // backgroundColor: 'red',
    resizeMode: 'contain',
  },
  logintext: {
    position: 'absolute',
    top: 700, // Adjust as needed
    width: '100%', // Adjust as needed
    height: 100, // Adjust as needed
    fontSize: 14,
    fontWeight: '500',
    color: 'white',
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
    marginTop: 500,
    width: 350,
    height: 40,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 20,
    borderColor: '#DDD',
    borderWidth: 1,
  },
  passwordinput: {
    width: 240,
    height: 40,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 20,
    borderColor: '#DDD',
    borderWidth: 1,
  },
  sendcodecontainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: 350,
  
  },
  sendbutton: {
    width: 100,
    height: 40,
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 20,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendbuttontext: {
    color: 'white',
    fontSize: 14,
    fontWeight: '500',
    width: '120%',
  },
  loginButton: {
    position: 'absolute',
    top: 440,
    width: 350,
    height: 50,
    backgroundColor: '#5676CF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,

  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});