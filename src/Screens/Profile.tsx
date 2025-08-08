import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import ProfileModal from '../Modals/ProfileModal';
import { useNavigation ,StackActions } from '@react-navigation/native';
const Profile = () => {
    const navigation = useNavigation<any>();

  const openModal = () => {
    navigation.dispatch(
      StackActions.push('ModalStack', {
        screen: 'Modals',
        params: {
          component: ProfileModal,
        },
      }),
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Your Profile</Text>

      <View style={styles.profileInfo}>
        <Text style={styles.name}>Shehroz</Text>
        <Text style={styles.email}>Shehroz@gmail.com</Text>
      </View>

      <ScrollView style={styles.options} showsVerticalScrollIndicator={false}>
        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Account Settings</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Booking History</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Payment Methods</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Notifications</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Privacy Policy</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.optionItem}>
          <Text style={styles.optionText}>Help & Support</Text>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity onPress={openModal} style={styles.logoutButton}>
        <Text style={styles.logoutText}>Profile-modal</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 24,
  },
  profileInfo: {
    marginBottom: 30,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    elevation: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: '#6B7280',
  },
  options: {
    flex: 1,
  },
  optionItem: {
    paddingVertical: 16,
    borderBottomColor: '#E5E7EB',
    borderBottomWidth: 1,
  },
  optionText: {
    fontSize: 16,
    color: '#374151',
  },
  logoutButton: {
    marginTop: 20,
    paddingVertical: 14,
    backgroundColor: '#EF4444',
    borderRadius: 12,
    alignItems: 'center',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
