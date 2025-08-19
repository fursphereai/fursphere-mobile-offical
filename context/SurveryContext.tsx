// SurveyContext.js
import React, { createContext, useContext, useState } from 'react';

const SurveyContext = createContext<any | undefined>(undefined);

export const SurveyProvider = ({ children }: { children: React.ReactNode }) => {
  const [surveyData, setSurveyData] = useState({
    user_info: {
      name: '',
      email: '',
      ip: '',
      mbti: '',
      test_times: 0,
      test_date: '',
      signup: false,
      email_signup_time: ''
    },
    pet_info: {
      PetSpecies: '',
      PetBreed: '',
      PetBreedCustom: '',
      PetGender: '',
      PetAge: '',
      PetName: '',
      PetPhoto: '',
      PetPublicUrl: '',
    },
    personality_and_behavior: {
      Energy_Socialization: {
        seek_attention: '',
        friend_visit_behaviors: '',
        react_new_friend: '',
      },
      Routin_Curiosity: {
        interact_with_toys: '',
        fur_care_7days: '',
        react_new_environment: '',
      },
      Decision_Making: {
        stranger_enter_territory: '',
        react_when_sad: '',
        respond_to_scold: '',
      },
      Structure_Spontaneity: {
        prefer_routine: '',
        toy_out_of_reach: '',
        follow_commands: '',
      },
    }
  });

  const updateSurveyData = (section: string, subsection: string | null, field: string, value: string) => {
    setSurveyData(prev => {
      if (subsection) {
        return {
          ...prev,
          [section]: {
            ...(prev as any)[section],
            [subsection]: {
              ...(prev as any)[section][subsection],
              [field]: value
            }
          }
        };
      } else {
        return {
          ...prev,
          [section]: {
            ...(prev as any)[section],
            [field]: value
          }
        };
      }
    });
  };

  return (
    <SurveyContext.Provider value={{ surveyData, updateSurveyData }}>
      {children}
    </SurveyContext.Provider>
  );
};

export const useSurvey = () => useContext(SurveyContext);