import { StyleSheet } from 'react-native';
import React from 'react';
import { createStackNavigator, CardStyleInterpolators } from '@react-navigation/stack';
import MyBottom from '../navigator/MyBottom';
import FeedScreen from '../Screens/FeedScreen';
import FeedScreenDetail from '../Screens/FeedScreenDetail';
import FeenModal from '../Modals/FeenModal';
import FeedDetailModal from '../Modals/FeedDetailModal';
import CountryScreen from '../Screens/CountryScreen';
import LanguageScreen from '../Screens/LanguageScreen';
import ProfileModal from '../Modals/ProfileModal';
import ProfileDetails from '../Modals/ProfileDetails';
const Stack = createStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Main bottom tab structure */}
      <Stack.Screen name="MyBottom" component={MyBottom} />

      {/* Feed screens */}
      <Stack.Screen
        name="FeedScreen"
        component={FeedScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
      <Stack.Screen
        name="FeedScreenDetail"
        component={FeedScreenDetail}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />

      {/* Language and Country screen group */}
      <Stack.Screen
        name="LanguageScreen"
        component={LanguageScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />
      <Stack.Screen
        name="CountryScreen"
        component={CountryScreen}
        options={{
          cardStyleInterpolator: CardStyleInterpolators.forHorizontalIOS,
        }}
      />

      {/* Modal group */}
      <Stack.Group
        screenOptions={{
          presentation: 'modal',
          gestureEnabled: true,
          cardStyleInterpolator: CardStyleInterpolators.forModalPresentationIOS,
        }}
      >
        <Stack.Screen name="FeenModal" component={FeenModal} />
        <Stack.Screen name="FeedDetailModal" component={FeedDetailModal} />
        <Stack.Screen name="ProfileModal" component={ProfileModal} />
         <Stack.Screen name="ProfileDetails" component={ProfileDetails} />
      </Stack.Group>
    </Stack.Navigator>
  );
};

export default MainStack;

const styles = StyleSheet.create({});
