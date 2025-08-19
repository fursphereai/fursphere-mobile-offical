import { supabase } from '@/app/utils/supabaseClient';
import React, { createContext, useContext, useState, ReactNode } from 'react';
import { usePetProfile } from './PetProfileContext';
type User = {
  id: string;
  name: string;
  email: string;
  // Add other user fields as needed
} | null;

type UserContextType = {
  user: User;
  setUser: (user: User) => void;
  logout: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

const savesummary = async (user: User) => {
  const userId = user?.id || "demo-user";

  const { data: conversations, error } = await supabase
  .from('conversations')
  .select('pet_id_int, messages')
  .eq('user_id', userId);

  if (error) {
    console.error('Error fetching conversations:', error);
    return;
  }

  for (const convo of conversations) {
    const petId = convo.pet_id_int;
    const messages = convo.messages;
  
    // Update memory for this pet (e.g., call your /chat/save endpoint)
    try {
      const res = await fetch('http://localhost:3001/chat/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, userId, petId }),
      });
      const summary = await res.json();
      console.log(`summary for pet ${petId}:`, summary);
  
      // Optionally, update the summary in Supabase
      const { error: updateError } = await supabase
        .from('conversations')
        .update({ summary: summary, updated_at: new Date() })
        .eq('user_id', userId)
        .eq('pet_id_int', petId);
  
      if (updateError) {
        console.error(`Error saving summary for pet ${petId}:`, updateError);
      }

      const { error } = await supabase
        .from('conversations')
        .update({ messages: [], updated_at: new Date() })
        .eq('user_id', userId);

      if (error) {
        console.error('Error deleting messages for all pets:', error);
      } else {
        console.log('Messages deleted for all pets of user', userId);
      }
    } catch (err) {
      console.error(`Error updating memory for pet ${petId}:`, err);
    }
  }
 
};

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(null);

  const logout = () => {
    savesummary(user);
    setUser(null);
    supabase.auth.signOut();

  };

  return (
    <UserContext.Provider value={{ user, setUser, logout }}>
      {children}
    </UserContext.Provider>
  );
};

// Custom hook for easy usage
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};