import { StyleSheet, Text, View, TouchableOpacity, Dimensions } from 'react-native';
import React from 'react';
import { useNavigation } from '@react-navigation/native'; 

const { width } = Dimensions.get('window');

const FeedDetailModal = () => {
  const navigation = useNavigation(); 
  const handleClose = () => {
    if (navigation && navigation.goBack) {
      navigation.goBack();
    } else {
      console.warn("Navigation is not available. Make sure this screen is inside a Navigation container.");
    }
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.modalContent}>
        <Text style={styles.title}>🎉 Success!</Text>
        <Text style={styles.message}>
          This is the Feed Detail Modal message. You can customize this as needed.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={handleClose} 
        >
          <Text style={styles.buttonText}>Close Feed Detail</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FeedDetailModal;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: width * 0.8,
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 5,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: '#10B981',
    marginBottom: 12,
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
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
