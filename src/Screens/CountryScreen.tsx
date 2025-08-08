import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation ,StackActions } from '@react-navigation/native';
import FeenModal from '../Modals/FeenModal';
const CountryScreen = () => {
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
    <View style={styles.container}>
      <Text style={styles.title}>Country Screen</Text>

      <Text style={styles.subtitle}>Explore country-related information below:</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Country Name: Placeholder</Text>
        <Text style={styles.cardText}>
          This screen is designed to show information about a selected country, such as its language, population, capital city, and more.
        </Text>
      </View>

      <TouchableOpacity style={styles.button}  onPress={openModal}>
        <Text style={styles.buttonText}> Language  modal</Text>
      </TouchableOpacity>
    </View>
  );
};

export default CountryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f1f1',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginBottom: 20,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    width: '100%',
    elevation: 3,
    marginBottom: 30,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
    color: '#333',
  },
  cardText: {
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
