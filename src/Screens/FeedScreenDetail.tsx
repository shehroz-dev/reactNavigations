import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import FeenModal from '../Modals/FeenModal'; // adjust the path if needed
import { useNavigation ,StackActions } from '@react-navigation/native';
const FeedScreenDetail = () => {
  
const navigation = useNavigation<any>();
 
   const openModal = () => {
     navigation.dispatch(
       StackActions.push('ModalStack', {
         screen: 'Modals',
         params: {
           component: FeenModal,
         },
       }),
     );
   };
     
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Feed Screen Detail</Text>

      <Text style={styles.description}>
        This is a detailed view of the feed item. Here you can display more in-depth information...
      </Text>

      <Text style={styles.additionalInfo}>
        - Posted by: John Doe{"\n"}
        - Category: Technology{"\n"}
        - Published: July 31, 2025
      </Text>

      <TouchableOpacity style={styles.button} onPress={openModal}>
        <Text style={styles.buttonText}>Feed Screen Detail</Text>
      </TouchableOpacity>

    </ScrollView>
  );
};

export default FeedScreenDetail;

const styles = StyleSheet.create({
  container: {
    padding: 24,
    backgroundColor: '#F3F4F6',
    flexGrow: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 16,
    textAlign: 'center',
  },
  description: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 22,
    marginBottom: 20,
    textAlign: 'justify',
  },
  additionalInfo: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 25,
    alignItems: 'center',
    marginHorizontal: 40,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
