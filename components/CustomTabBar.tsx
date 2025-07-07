import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter, usePathname } from 'expo-router';

interface CustomTabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const CustomTabBar: React.FC<CustomTabBarProps> = ({ state, descriptors, navigation }) => {
  const router = useRouter();
  const pathname = usePathname();

  const getIconSource = (routeName: string, focused: boolean) => {
    switch (routeName) {
      case 'index':
        return focused
          ? require('../assets/navigation/home_selected.png')
          : require('../assets/navigation/home.png');
      case 'shop':
        return focused
          ? require('../assets/navigation/shop_selected.png')
          : require('../assets/navigation/shop.png');
      case 'aichat':
        return require('../assets/icons/aichat.png');
      case 'devices':
        return focused
          ? require('../assets/navigation/devices_selected.png')
          : require('../assets/navigation/devices.png');
      case 'pets':
        return focused
          ? require('../assets/navigation/my pet_selected.png')
          : require('../assets/navigation/my pet.png');
      default:
        return require('../assets/navigation/home.png');
    }
  };

  const getTabLabel = (routeName: string) => {
    switch (routeName) {
      case 'index':
        return 'Home';
      case 'shop':
        return 'Shop';
      case 'aichat':
        return '';
      case 'devices':
        return 'Devices';
      case 'pets':
        return 'Pets';
      default:
        return routeName;
    }
  };

  return (
    <View style={styles.tabBar}>
      {state.routes.map((route: any, index: number) => {
        const { options } = descriptors[route.key];
        const label = getTabLabel(route.name);
        const isFocused = state.index === index;
        const iconSource = getIconSource(route.name, isFocused);

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        // Special handling for AI Chat tab
        if (route.name === 'aichat') {
          return (
            <TouchableOpacity
              key={route.key}
              onPress={onPress}
              style={styles.middleIconContainer1}
            >
              <View style={styles.middleIconContainer2}>
                <Image
                  source={iconSource}
                  style={[styles.middleIcon, { tintColor: '#FFFFFF' }]}
                />
                <View style={styles.shadowMask} />
              </View>
            </TouchableOpacity>
          );
        }

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={styles.tabItem}
          >
            <Image
              source={iconSource}
              style={[
                styles.tabIcon,
                { 
                  tintColor: isFocused ? '#5676CF' : 'gray',
                  opacity: isFocused ? 1 : 0.6 
                }
              ]}
            />
            {label && (
              <Text style={[
                styles.tabLabel,
                { color: isFocused ? '#5676CF' : 'gray' }
              ]}>
                {label}
              </Text>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: 'row',
    borderWidth: 0,
    borderTopWidth: 0,
    height: 100,
    paddingBottom: 30,
    paddingTop: 0,
    backgroundColor: '#FFFDFA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.5,
    shadowRadius: 10.5,
    zIndex: 1,
    overflow: 'visible',
    position: 'relative',
  },
  tabItem: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 10,
  },
  tabIcon: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  middleIconContainer1: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#FFFDFA',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: -20,
    left: '50%',
    marginLeft: -40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -15 },
    shadowOpacity: 0.1,
    shadowRadius: 15.5,
    zIndex: 10,
  },
  middleIconContainer2: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#B8C7F2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  middleIcon: {
    width: 30,
    height: 30,
  },
  shadowMask: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 32.5,
    backgroundColor: 'transparent',
  },
});

export default CustomTabBar; 