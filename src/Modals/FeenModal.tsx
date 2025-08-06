import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

const FeenModal = () => {
  const navigation = useNavigation();

  const handleNavigateToFeedDetail = () => {
    navigation.navigate('FeedDetailModal'); // Make sure this is defined in your stack
  };

  const handleClose = () => {
    navigation.goBack(); // Navigate back to the previous screen
  };

  return (
    <View style={styles.container}>
      <View style={styles.modalContainer}>
        <Text style={styles.title}>🎉 Congratulations!</Text>
        <Text style={styles.message}>
          You have successfully completed the feed action.
        </Text>

        <TouchableOpacity style={styles.button} onPress={handleNavigateToFeedDetail}>
          <Text style={styles.buttonText}>Feed Modal</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
          <Text style={styles.closeButtonText}>Close</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FeenModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: width * 0.85,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    color: '#374151',
    textAlign: 'center',
    marginBottom: 20,
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    marginBottom: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  closeButton: {
    paddingVertical: 8,
  },
  closeButtonText: {
    color: '#EF4444',
    fontSize: 14,
    fontWeight: '500',
  },
});
