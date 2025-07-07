import React from 'react';
import { View } from 'react-native';
import { Bubble } from 'react-native-gifted-chat';

const renderMessage = (props: any) => {
  const { currentMessage } = props;

  if (currentMessage.user._id === 1) {
    return (
      <View style={{
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-end"
      }}>
        <Bubble
          {...props}
          wrapperStyle={{
            right: {
              backgroundColor: '#778FD7',
              borderColor: '#E6E6E6',
              borderWidth: 1,
              marginRight: 12,
              marginVertical: 12,
              borderRadius: 12
            },
          }}
          textStyle={{
            right: {
              color: 'white',
              fontSize: 14,
              // fontFamily: FONTS.bold
            }
          }}
        />
      </View>
    );
  }
  if (currentMessage.user._id === 2) {
    return (
      <View style={{
        flex: 1,
        flexDirection: "row",
        justifyContent: "flex-start"
      }}>
        <Bubble
          {...props}
          wrapperStyle={{
            left: {
              backgroundColor: 'white',
              borderColor: '#E6E6E6',
              borderWidth: 1,
              marginLeft: 12,
              marginVertical: 12,
              borderRadius: 12
            }
          }}
          textStyle={{
            left: {
              color: '#000',
              fontSize: 14,
            }
          }}
        />
      </View>
    );
  }
  return null;
};

export default renderMessage;