import React from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import { Text } from 'react-native-gesture-handler';
// Import Tab screens
import Home from './src/Screens/Home';
import Profile from './src/Screens/Profile';
import Search from './src/Screens/Search';

// Create Navigators
const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const createRouteScreen = {
  component: ({ route }) => {
    const { component: Component, params } = route?.params || {};

    

    return <Component {...(params || {})} />;
  },
  options: ({ route }) => ({
    title: route?.params?.title || '',
  }),
};


// Navigator for screens
const ScreenStackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Screens"
        component={createRouteScreen.component}
        options={createRouteScreen.options}
      />
    </Stack.Navigator>
  );
};

// Navigator for modal
const ModalStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}}>
      <Stack.Screen
        name="Modals"
        component={createRouteScreen.component}
        options={createRouteScreen.options}
      />
      <Stack.Screen
        name="ModalScreen"
        component={createRouteScreen.component}
        options={createRouteScreen.options}
      />
    </Stack.Navigator>
  );
};

// Main Tab Navigator
const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: '#007AFF',
        tabBarInactiveTintColor: '#8E8E93',
      }}>
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          tabBarLabel: 'Home',
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarLabel: 'Profile',
        }}
      />
      <Tab.Screen
        name="Search"
        component={Search}
        options={{
          tabBarLabel: 'Search',
        }}
      />
    </Tab.Navigator>
  );
};

// Main App Component
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{headerShown: false}}>
        <Stack.Screen name="Tabs" component={TabNavigator} />
        <Stack.Screen name="ScreenStack" component={ScreenStackNavigator} />
        <Stack.Group
          screenOptions={{
            presentation: 'modal',
            animation: 'slide_from_bottom',
            headerShown: false,
          }}>
          <Stack.Screen name="ModalStack" component={ModalStackNavigator} />
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;