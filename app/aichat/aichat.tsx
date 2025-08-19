import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Keyboard,
  TouchableWithoutFeedback,
  ImageBackground,
  Image,
} from 'react-native';

import { router, useLocalSearchParams } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '@/context/UserContext';
import { supabase } from '../utils/supabaseClient';

export default function AIChatScreen( ) {
  const params = useLocalSearchParams();
  const pet = JSON.parse(params.pet as string);
  

  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const { user } = useUser();
  const [isFirstTime, setIsFirstTime] = useState(true);
  // save & load chat
  const saveChat = async (petId: string, messages: any) => {
    const userId = user?.id || "demo-user";
    // await AsyncStorage.setItem(`chat_${petId}`, JSON.stringify(messages));
    // console.log('saved chat');
    // const res = await fetch('http://localhost:3001/chat/save', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({ messages: messages, userId, petId }),
    //   });
    // const summary =  await res.json();
    // console.log('summary', summary);

    await supabase
    .from('conversations')
    .update({ messages: messages, updated_at: new Date() })
    .eq('user_id', userId)
    .eq('pet_id_int', petId);
   

    // const { data, error } = await supabase
    // .from('conversations')
    // .update({ summary: summary, updated_at: new Date() })
    // .eq('user_id', userId)
    // .eq('pet_id_int', petId);
    // if (error) {
    //   console.error('Error saving summary to Supabase:', error);
    // }
    console.log('saved chat to supabase');
  };


  const getChat = async (petId: string) => {
    
    const { data, error } = await supabase
    .from('conversations')
    .select('messages, summary')
    .eq('pet_id_int', petId)
    .eq('user_id', user?.id)
    .single();


    if (error) {
      console.error('Error fetching conversation:', error);
    } else if (data) {
      const messages = data.messages; // Array of chat messages
      const memory = data.summary;    // The summary/conclusion (memory)
      // Use messages and memory as needed
      return { messages, memory };
    }
  };

  const hello = async (petId: string, petDescription: string, userId: string) => {
    try {
      const res = await fetch('http://localhost:3001/hello', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ pet_description: pet.description, userId: user?.id, petId: pet.id }),
      });
      const data = await res.json();
      console.log('hello frontend', data.hello);
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, text: data.hello, sender: "bot", createdAt: new Date() }
      ]);
    } catch (error) {
      console.error('Error sending message hello:', error);
    }
  };

  const memoryhello = async (memory: string, petId: string, petDescription: string, userId: string) => {
    try {
      const res = await fetch('http://localhost:3001/memoryhello', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ memory: memory, pet_description: petDescription, userId: userId, petId: petId }),
      });
      const data = await res.json();
      console.log('memoryhello frontend', data.memoryhello);
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, text: data.memoryhello, sender: "bot", createdAt: new Date() }
      ]);
    } catch (error) {
      console.error('Error sending message memoryhello:', error);
    }
  };

  useEffect(() => {
    const fetchChat = async () => {
      const chatData = await getChat(pet.id);
      setMessages(chatData?.messages || []);
      if (chatData?.messages.length == 0 && chatData?.memory == null) {
        hello(pet.id, pet.description, user?.id || '');
      } else if (chatData?.messages.length == 0 && chatData?.memory != null) {
        memoryhello(chatData?.memory, pet.id, pet.description, user?.id || '');
      }
    };
    fetchChat();

  }, []);




  const sendMessage = async (input: string) => {

    setMessages(prev => [...prev, { id: Date.now(), text: input, sender: "user", createdAt: new Date() }]);
    const formattedMessages = messages.map(m => ({
      role: m.sender === "user" ? "user" : "bot",
      content: m.text,
    }));

    console.log('messages', messages);

    const petId = pet.id;
    console.log('petId', petId);
    console.log('formattedMessages 用户发送1', formattedMessages);

    

    formattedMessages.push({ role: "user", content: input });
    console.log('formattedMessages 用户发送2', formattedMessages);
  
    // Use a unique userId (from auth, or fallback to device id)
    const userId = user?.id || "demo-user";
    
  
    // const userId = user?.name || "demo-user";
    // Call your backend
    try {
      const res = await fetch('http://localhost:3001/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: formattedMessages, userId, petId, pet_description: pet.description, relationship: pet.relationship }),
      });
      const data = await res.json();
      console.log('data 后端', data);
      setMessages(prev => [
        ...prev,
        { id: Date.now() + 1, text: data.reply, sender: "bot", createdAt: new Date() }
      ]);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  
   
  };


  const renderItem = ({ item }: { item: any }) => (
    <View
      style={[
        styles.messageContainer,
        item.sender === "user" ? styles.userMessage : styles.botMessage,
      ]}
    >
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
  <View style={styles.chatContainer}>
    {/* header */}
    <View 
      style={styles.headerContainer}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          // router.push({ pathname: '/(tabs)'});
          router.replace('/(tabs)'); 
          saveChat(pet.id, messages);
        }}
      >
        <Ionicons
          name="chevron-back"
          size={28}
          color="#27355D"
        />

      </TouchableOpacity>

      <Text style={styles.headerText}>{pet.name}</Text>

      <Image
            source={{ uri: pet.photo }}
            style={styles.petImage}
       />
    </View>

    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: '#FAF9F6' }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={80}
    >
      
        <View style={{ flex: 1 }}>
          <FlatList
            style= {styles.chatList}
            ref={flatListRef}
            data={messages}
            keyExtractor={item => item.id.toString()}
            renderItem={renderItem}
            contentContainerStyle={{ padding: 16, paddingBottom: 80 }}
            onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: true })}
          />
          <View style={styles.inputBar}>
            <Image source={require('../../assets/aichat/chat-micro.png')} style={styles.microIcon} />
            <Image source={require('../../assets/aichat/chat-camera.png')} style={styles.cameraIcon} />
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder={`Message ${pet.name}...`}
              onSubmitEditing={() => {
                sendMessage(input);
                setInput('');
              }}
              returnKeyType="send"
            />
            {/* <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
            </TouchableOpacity> */}
          </View>
        </View>
 
    </KeyboardAvoidingView>
  </View>
  );
}

const styles = StyleSheet.create({

  headerContainer: {
    width: '100%',
    height: 120,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingTop: 10,
    backgroundColor: '#FFFFFF',
  },
  petImage: {
    width: 55,
    height: 55,
    borderWidth: 3,
    borderRadius: 27.5,
    borderColor: '#4B367B',
    position: 'absolute',
    left: 320,
    top: 60,
  },
  backButton: {
    position: 'absolute',
    left: 20,
    color: '#27355D',
    top: 75,
  },
  icon: {
    height: 25,
    width: 25,
  },
  headerText: {
    fontSize: 20,
    fontWeight: '400',
    color: '#101828',
    position: 'absolute',
    alignSelf: 'center',
    top: 75,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#FAF9F6',
    marginTop: 0,
    marginBottom: 0,
    width: '100%',      
    height: '100%',     
    alignSelf: 'center' 
  },
  chatList: {
    flex: 1,
    borderTopWidth: 1,
    borderColor: '#C9C9C9',
    marginTop: 0,
    marginBottom: 80,
    width: '100%',      
    height: '100%',     
    alignSelf: 'center',
  },
  messageContainer: {
    maxWidth: '75%',
    marginVertical: 6,
    padding: 12,
    borderRadius: 16,
  
  },
  userMessage: {
    backgroundColor: '#778FD7',
    alignSelf: 'flex-end',

  },
  botMessage: {
    backgroundColor: '#FFFFFF',
    alignSelf: 'flex-start',
  },
  messageText: {
    color: '#222',
    fontSize: 16,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderColor: '#eee',
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 120,
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    height: 40,
    marginTop: -40,
    marginRight: 10,
    marginLeft: 30,
    borderWidth: 1,
    borderColor: '#B1B0AE',
  },
  microIcon: {
    width: 30,
    height: 30,
    marginTop: -40,
    marginLeft: 10,
  },
  cameraIcon: {
    width: 30,
    height: 30,
    marginTop: -40,
    marginLeft: 20,
  },
  sendButton: {
    backgroundColor: '#5676CF',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
});