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
  // Add other fields as needed
}

// Define the context value type
interface PetProfileContextType {
  petProfile: PetProfile[]; // or PetProfile if you only want one
  setPetProfile: (pets: PetProfile[]) => void;
  addPetProfile: (pet: PetProfile) => void;
  resetPetProfile: () => void;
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
  };

// Provider component
export const PetProfileProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [petProfile, setPetProfile] = useState<PetProfile[]>([testPet, testPet2]);

  const addPetProfile = (pet: PetProfile) => setPetProfile((prev) => [...prev, pet]);
  const resetPetProfile = () => setPetProfile([]);

  return (
    <PetProfileContext.Provider value={{ petProfile, setPetProfile, addPetProfile, resetPetProfile }}>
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