import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { useFonts } from 'expo-font';
import { router, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { PetProfileProvider } from '../context/PetProfileContext';

import { useColorScheme } from '@/hooks/useColorScheme';
import { useContext, useEffect } from 'react';
import { UserProvider, useUser } from '../context/UserContext';
import { View } from 'react-native';
import { HeaderBackButton } from '@react-navigation/elements';
import { Text } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { SurveyProvider } from '../context/SurveryContext';

export default function RootLayout() {
  const colorScheme = useColorScheme();

  
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
    Ubuntu: require('../assets/fonts/Ubuntu-Bold.ttf'),

  });

  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  function CustomHeader({ navigation, back, options }: any) {
    return (
      <View style={{ height: 100, flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#C9C9C9' }}>
        {back ? (
          <Ionicons
            name="close"
            size={30}
            color="#27355D"
            onPress={navigation.goBack}
            label={''} // No text
            style={{ marginLeft: 20, marginTop: 50 }}
          />
        ) : null}
        <Text style={{ position: 'absolute', fontWeight: 500, fontSize: 16, marginLeft:142, marginTop: 50 }}>
         Create Fursona
        </Text>
      </View>
    );
  }


  return (
    <UserProvider>
      <PetProfileProvider>
       <SurveyProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="hatch" options={{ 
              header: (props) => <CustomHeader {...props} />,
            
            }} />
            <Stack.Screen name="hatch2" options={{ 
              header: (props) => <CustomHeader {...props} />,
            
            }} />
            <Stack.Screen name="pet-form" options={{ headerShown: false }} />
            <Stack.Screen name="loading" options={{ headerShown: false }} />
            <Stack.Screen name="loading2" options={{ headerShown: false }} />
            <Stack.Screen name="loading3" options={{ headerShown: false }} />
            <Stack.Screen name="aichat" options={{ presentation: 'transparentModal', headerShown: false }} />
            <Stack.Screen name="mbti"  options={{ 
              header: (props) => <CustomHeader {...props} /> }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
      </SurveyProvider>
      </PetProfileProvider>
    </UserProvider>
  );
}
