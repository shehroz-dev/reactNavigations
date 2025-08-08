import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation ,StackActions} from '@react-navigation/native';
import ProfileDetails from './ProfileDetails';
const ProfileModal = () => {
  const navigation = useNavigation<any>();
 
   const openModal = () => {
     navigation.dispatch(
       StackActions.push('ModalStack', {
         screen: 'Modals',
         params: {
           component: ProfileDetails,
         },
       }),
     );
   };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.header}>👤 Profile Details</Text>

        <View style={styles.item}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>Shehroz</Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>sharoz@example.com</Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.label}>Phone:</Text>
          <Text style={styles.value}>+92 300 1234567</Text>
        </View>

        <View style={styles.item}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>Lahore, Pakistan</Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={openModal}>
          <Text style={styles.buttonText}>ProfileDetails</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProfileModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#00000099', // semi-transparent overlay
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 5,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  item: {
    marginBottom: 12,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 18,
    color: '#000',
    fontWeight: '500',
  },
  button: {
    marginTop: 20,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
