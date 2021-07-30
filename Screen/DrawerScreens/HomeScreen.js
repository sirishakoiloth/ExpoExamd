

// Import React and Component
import React from 'react';
import {View, Text, SafeAreaView, TouchableOpacity} from 'react-native';

const HomeScreen = (props) => {
  return (
    <SafeAreaView style={{flex: 1}}>
      <View style={{flex: 1, padding: 16}}>
        <View
          style={{
            flex: 1,
            alignItems: 'center', 
            justifyContent: 'center',
          }}>
          <Text
            style={{
              fontSize: 20,
              textAlign: 'center',
              marginBottom: 16,
            }}>
            Student Dashboard
            {'\n\n'}
            This is the Home Screen
          </Text>
        </View>
        <Text
          style={{
            fontSize: 18,
            textAlign: 'center',
            color: 'grey',
          }}>
          (Exams, Engagements, Documents, Recommendations, Marketplace)
          
        </Text>
        <Text
          style={{
            fontSize: 16,
            textAlign: 'center',
            color: 'grey',
          }}>
          www.examd.us
        </Text>
      </View>
    </SafeAreaView>
  );
};

export default HomeScreen;
