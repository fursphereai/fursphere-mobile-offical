import { StyleSheet, Button, Image, Text, View, TextInput, TouchableOpacity, Alert } from 'react-native';

import * as WebBrowser from 'expo-web-browser';
import React, { useState, useEffect, useContext } from 'react';
import { makeRedirectUri } from 'expo-auth-session';
import { useRouter } from 'expo-router';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Note: You'll need to set up your context providers in the root layout
  // const {userId, logginUserId} = useContext(userContext);
  // const {petProfile, updatePetProfile, initialPetProfile, setPetProfile} = useContext(PetProfileContext);

  const [userInfo, setUserInfo] = useState(null);



//   const [request, response, promptAsync] = Google.useAuthRequest({
//     iosClientId: '695709179277-l00597edn0dmqvtk89b91r8teiqufblb.apps.googleusercontent.com',
//   });

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      // You'll need to import your supabase client here
      // const { data, error } = await supabase.auth.signInWithPassword({
      //   email,
      //   password,
      // });

      // if (error) {
      //   console.log('Supabase login error:', error);
      //   Alert.alert('Login Failed', error.message || JSON.stringify(error));
      // } else {
      //   // Fetch user data from users table
      //   const { data: userData, error: userError } = await supabase
      //     .from('user_pet_data')
      //     .select('*')
      //     .eq('email', email)
      //     .single();

      //   if (userError) {
      //     console.log('Error fetching user data:', userError);
      //     router.replace('/(tabs)');
      //   } else {
      //     console.log('User data fetched successfully:', userData);
      //     router.replace('/(tabs)');
      //   }

      //   console.log('Supabase login success:', data);
      //   Alert.alert('Login Success', 'You are now logged in!');
      // }

      // For now, just navigate to tabs
      router.replace('/(tabs)');
      Alert.alert('Login Success', 'You are now logged in!');
    } catch (err) {
      console.log('Unexpected error:', err);
      Alert.alert('Network or Unexpected Error', err instanceof Error ? err.message : JSON.stringify(err));
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login & Signup</Text>
      <TextInput
        style={styles.input}
        placeholder="Pick your Name!"
        value={username}
        onChangeText={setUsername}
      />
      
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
        returnKeyType="next"
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        autoCapitalize="none"
        autoCorrect={false}
      />
      
      <TouchableOpacity onPress={() => { }} activeOpacity={0.7}>
        <Image 
          source={require('../../assets/icons/gmaillogo.png')} 
          style={{ 
            marginTop: 10, 
            width: 45,  
            height: 45, 
          }}  
        />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.loginButton} onPress={handleLogin}>
        <Text style={styles.loginButtonText}>Login & Signup</Text>
      </TouchableOpacity> 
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
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '90%',
    height: 40,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 15,
    marginVertical: 10,
    borderRadius: 20,
    borderColor: '#DDD',
    borderWidth: 1,
  },
  loginButton: {
    width: '50%',
    height: 50,
    backgroundColor: '#5676CF',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 30,
    marginVertical: 60,
  },
  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});