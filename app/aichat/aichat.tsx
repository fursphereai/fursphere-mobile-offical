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

export default function AIChatScreen( ) {
  const [chat, setChat] = useState([]);
  // save & load chat
  const saveChat = async (petId: string, messages: any) => {
    await AsyncStorage.setItem(`chat_${petId}`, JSON.stringify(messages));
    console.log('saved chat');
  };

  // get chat
  const getChat = async (petId: string) => {
    const chat = await AsyncStorage.getItem(`chat_${petId}`);
    return chat ? JSON.parse(chat) : [];
  };

  useEffect(() => {
    const fetchChat = async () => {
      const chatData = await getChat(pet.id);
      setMessages(chatData);
      console.log('chat', chatData);
    };
    fetchChat();
  }, []);

  // save & load chat

  //
  const params = useLocalSearchParams();
  const pet = JSON.parse(params.pet as string);

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: `Hello! ${pet.name} How can I help you?`,
      sender: "bot",
      createdAt: new Date(),
    },
    ...chat,
  ]);
  const [input, setInput] = useState('');
  const flatListRef = useRef<FlatList>(null);

  const sendMessage = () => {
    if (!input.trim()) return;
    const newMessage = {
      id: Date.now(),
      text: input,
      sender: "user",
      createdAt: new Date(),
    };
    setMessages(prev => [...prev, newMessage]);
    setInput('');

    // Simulate bot reply
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now() + 1,
          text: "This is a mock AI reply.",
          sender: "bot",
          createdAt: new Date(),
        },
      ]);
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 800);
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
  console.log('messages', messages);

  return (
  <View style={styles.chatContainer}>
    {/* header */}
    <ImageBackground
      source={require('../../assets/aichat/header.png')}
      style={styles.headerContainer}
      imageStyle={styles.backgroundImage}
    >
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => {
          router.back();
          saveChat(pet.id, messages);
        }}
      >
        <Image
          source={require('../../assets/aichat/headerback.png')}
          resizeMode='contain'
          style={styles.icon}
        />

      </TouchableOpacity>

      <Text style={styles.headerText}>{pet.name}</Text>

      <Image
            source={{ uri: pet.photo }}
            style={styles.petImage}
       />
    </ImageBackground>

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
            <TextInput
              style={styles.input}
              value={input}
              onChangeText={setInput}
              placeholder="Type a message..."
              onSubmitEditing={sendMessage}
              returnKeyType="send"
            />
            <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
              <Text style={{ color: 'white', fontWeight: 'bold' }}>Send</Text>
            </TouchableOpacity>
          </View>
        </View>
 
    </KeyboardAvoidingView>
  </View>
  );
}

const styles = StyleSheet.create({

  headerContainer: {
    width: '100%',
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingTop: 10,
  },
  petImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    position: 'absolute',
    left: 130,
    top: -60,
  },
  backgroundImage: {
    width: 460,
    height: 200,
    position: 'absolute',
    left: -20,
    top: -110,
    resizeMode: 'cover',
  },
  backButton: {
    position: 'absolute',
    left: 20,
    top: 10,
  },
  icon: {
    height: 25,
    width: 25,
  },
  headerText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#715A44',
    position: 'absolute',
    left: 60,
    top: 10,
  },
  chatContainer: {
    flex: 1,
    backgroundColor: '#FAF9F6',
    marginTop: 100,
    marginBottom: 30,
    width: '100%',      
    height: '70%',     
    alignSelf: 'center' 
  },
  chatList: {
    flex: 1,
    backgroundColor: '#FAF9F6',
    marginTop: 0,
    marginBottom: 100,
    width: '100%',      
    height: '100%',     
    alignSelf: 'center' 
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
    backgroundColor: '#E6E6E6',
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
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderColor: '#eee',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
  },
  input: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 16,
    marginRight: 8,
  },
  sendButton: {
    backgroundColor: '#5676CF',
    borderRadius: 20,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
});