import React, { createContext, useState, useContext } from 'react';

// Define the shape of a pet profile
export interface PetProfile {
  id: string;
  name: string;
  photo: string;
  species: string;
  breed: string;
  gender: string;
  age: string;
  locked: boolean;
  relationship: string;
  description: string;
  // Add other fields as needed
}

// Define the context value type
interface PetProfileContextType {
  petProfile: PetProfile[]; // or PetProfile if you only want one
  setPetProfile: (pets: PetProfile[]) => void;
  addPetProfile: (pet: PetProfile) => void;
  resetPetProfile: () => void;
  updatePetProfile: (updatedPet: PetProfile) => void;
  removePetProfile: (id: string) => void;
}

// Create the context
export const PetProfileContext = createContext<PetProfileContextType | undefined>(undefined);


const testPet: PetProfile = {
    id: '1',
    name: 'daidai',
    photo: 'https://mhvvbxrdztgnaxtusobx.supabase.co/storage/v1/object/public/pet-photos/1748747766897.png',
    species: 'dog',
    breed: 'golden retriever',
    gender: 'male',
    age: '10',
    locked: true,
    relationship: 'friend',
    description: 'daidai is a golden retriever',
  };
   

  const testPet2: PetProfile = {
    id: '2',
    name: 'tiaotiao',
    photo: 'https://mhvvbxrdztgnaxtusobx.supabase.co/storage/v1/object/public/pet-photos/1744760059292.jpg',
    species: 'cat',
    breed: 'persian',
    gender: 'female',
    age: '10',
    locked: true,
    relationship: 'friend',
    description: 'tiaotiao is a persian cat',
  };
  

// Provider component
export const PetProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [petProfile, setPetProfile] = useState<PetProfile[]>([]);

  const addPetProfile = (pet: PetProfile) => setPetProfile((prev) => [...prev, pet]);
  const resetPetProfile = () => setPetProfile([]);
  const updatePetProfile = (updatedPet: PetProfile) => {
    setPetProfile(prev =>
      prev.map(pet =>
        pet.id === updatedPet.id
          ? { ...pet, ...updatedPet }
          : pet
      )
    );
  };
  const removePetProfile = (id: string) => {
    setPetProfile(prev => prev.filter(pet => pet.id !== id));
  };
  

  return (
    <PetProfileContext.Provider value={{ petProfile, setPetProfile, addPetProfile, resetPetProfile, updatePetProfile, removePetProfile }}>
      {children}
    </PetProfileContext.Provider>
  );
};

// Custom hook for easy usage
export const usePetProfile = () => {
  const context = useContext(PetProfileContext);
  if (!context) throw new Error('usePetProfile must be used within a PetProfileProvider');
  return context;
};