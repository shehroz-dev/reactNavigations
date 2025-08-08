import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import About from './About';
// import Success from '../Modals/Success';
import FeedScreen from '../Screens/FeedScreen';
import { useNavigation } from '@react-navigation/native';
import { StackActions } from '@react-navigation/native';

const Home = ({  }: any) => {
   const navigation = useNavigation<any>();

  const navigateToFeedScreen = () => {
    navigation.dispatch(
      StackActions.push('ScreenStack', {
        screen: 'Screens',
        params: {
          component: FeedScreen,
        },
      }),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.welcomeText}>Welcome</Text>
        <Text style={styles.description}>
          This is your home screen. Start exploring your app features from here!
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity onPress={navigateToFeedScreen} style={styles.primaryButton}>
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>

        {/* <TouchableOpacity onPress={() => navigation.navigate('Success')} style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Learn More</Text>
        </TouchableOpacity> */}

      </View>
    </SafeAreaView>
  );
};
0
export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F9FC',
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  header: {
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    textAlign: 'center',
    marginTop: 10,
    lineHeight: 22,
  },
  buttonContainer: {
    alignItems: 'center',
  },
  primaryButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
    marginBottom: 15,
    elevation: 4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  secondaryButton: {
    borderColor: '#3B82F6',
    borderWidth: 2,
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 30,
  },
  secondaryButtonText: {
    color: '#3B82F6',
    fontSize: 16,
    fontWeight: '600',
  },
});
