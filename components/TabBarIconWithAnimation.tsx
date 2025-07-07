import React from 'react';
import { Image, StyleSheet } from 'react-native';

interface TabBarIconWithAnimationProps {
  iconSource: any;
  routeName: string;
  focused?: boolean;
}

const TabBarIconWithAnimation: React.FC<TabBarIconWithAnimationProps> = ({ 
  iconSource, 
  routeName, 
  focused = false 
}) => {
  return (
    <Image
      source={iconSource}
      style={[
        styles.icon,
        { 
          tintColor: focused ? '#5676CF' : 'gray',
          opacity: focused ? 1 : 0.6 
        }
      ]}
    />
  );
};

const styles = StyleSheet.create({
  icon: {
    width: 24,
    height: 24,
  },
});

export default TabBarIconWithAnimation; 