import React, { createContext, useState, useContext } from 'react';

// Define the shape of a pet profile
export interface PetProfile {
  id: string;
  name: string;
  photo: string;
  color: string;
  species: string;
  breed: string;
  gender: string;
  spayed: string;
  weight: string;
  birthday: string;
  arrivetime: string;
  locked: boolean;
  relationship: string;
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
    color: 'black',
    species: 'dog',
    breed: 'golden retriever',
    gender: 'male',
    spayed: 'yes',
    weight: '10kg',
    birthday: '2020-01-01',
    arrivetime: '2020-01-01',
    locked: false,
    relationship: 'friend',
  };

  const testPet2: PetProfile = {
    id: '2',
    name: 'tiaotiao',
    photo: 'https://mhvvbxrdztgnaxtusobx.supabase.co/storage/v1/object/public/pet-photos/1744760059292.jpg',
    color: 'black',
    species: 'cat',
    breed: 'persian',
    gender: 'female',
    spayed: 'yes',
    weight: '5kg',
    birthday: '2020-01-01',
    arrivetime: '2020-01-01',
    locked: true,
    relationship: 'friend',
  };

// Provider component
export const PetProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [petProfile, setPetProfile] = useState<PetProfile[]>([testPet, testPet2]);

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