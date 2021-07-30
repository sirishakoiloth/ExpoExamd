// Example of Splash, Login and Sign Up in React Native
// https://aboutreact.com/react-native-login-and-signup/
import 'react-native-gesture-handler';

// Import React and Component
import React from 'react';

// Import Navigators from React Navigation
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';

// Import Screens
import SplashScreen from './Screen/SplashScreen';
import LoginScreen from './Screen/LoginScreen';
import RegisterScreen from './Screen/RegisterScreen';
import ForgotPassword from './Screen/ForgotPassword';
import ForgotUsername from './Screen/ForgotUsername';
import DrawerNavigationRoutes from './Screen/DrawerNavigationRoutes';
import SystemCheckScreen from './Screen/SystemCheckScreen';
import PrivacyPolicyScreen from './Screen/PrivacyPolicyScreen';
import ExamRulesScreen from './Screen/ExamRulesScreen';
import ExamAuthScreen from './Screen/ExamAuthScreen';
import LicenseAuthScreen from './Screen/LicenseAuthScreen';


const Stack = createStackNavigator();

const Auth = () => {
  // Stack Navigator for Login and Sign up Screen
  return (
    <Stack.Navigator initialRouteName="LoginScreen">
      <Stack.Screen
        name="LoginScreen"
        component={LoginScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="RegisterScreen"
        component={RegisterScreen}
        options={{
          title: 'Register', //Set Header Title
          headerStyle: {
            backgroundColor: '#307ecc', //Set Header color
          },
          headerBackTitle: "Back",
          headerTintColor: '#fff', //Set Header text color
          headerTitleStyle: {
            fontWeight: 'bold', //Set Header text style
          },
        }}
      />
      
    <Stack.Screen
            name="ForgotPassword"
            component={ForgotPassword}
            options={{
              title: 'Forgot Password',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="ForgotUsername"
            component={ForgotUsername}
            options={{
              title: 'Forgot Username',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="SystemCheckScreen"
            component={SystemCheckScreen}
            options={{
              title: 'System Check',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="PrivacyPolicyScreen"
            component={PrivacyPolicyScreen}
            options={{
              title: 'Privacy Policy',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="ExamRulesScreen"
            component={ExamRulesScreen}
            options={{
              title: 'Exam Rules',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="ExamAuthScreen"
            component={ExamAuthScreen}
            options={{
              title: 'Exam Auth',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />
      <Stack.Screen
            name="LicenseAuthScreen"
            component={LicenseAuthScreen}
            options={{
              title: 'License Auth',
              headerStyle: {
                backgroundColor: '#307ecc', //Set Header color
              },
              headerBackTitle: "Back",
              headerTintColor: '#fff', //Set Header text color
              headerTitleStyle: {
                fontWeight: 'bold', //Set Header text style
              },
            }}
          />    
    </Stack.Navigator>
    
  );
};

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="SplashScreen">
        {/* SplashScreen which will come once for 5 Seconds */}
        <Stack.Screen
          name="SplashScreen"
          component={SplashScreen}
          // Hiding header for Splash Screen
          options={{headerShown: false}}
        />
        {/* Auth Navigator: Include Login and Signup */}
        <Stack.Screen
          name="Auth"
          component={Auth}
          options={{headerShown: false}}
        />
        {/* Navigation Drawer as a landing page */}
        <Stack.Screen
          name="DrawerNavigationRoutes"
          component={DrawerNavigationRoutes}
          // Hiding header for Navigation Drawer
          options={{headerShown: false}}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;