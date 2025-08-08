import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation ,StackActions } from '@react-navigation/native';
import FeedScreenDetail from './FeedScreenDetail';
const FeedScreen = () => {
     const navigation = useNavigation<any>();
    
      const navigateToFeedScreenDetail = () => {
        navigation.dispatch(
          StackActions.push('ScreenStack', {
            screen: 'Screens',
            params: {
              component: FeedScreenDetail,
            },
          }),
        );
      };
    
  const feedData = [
    { id: 1, title: 'Card One', description: 'This is the description for card one.' },
    { id: 2, title: 'Card Two', description: 'This is the description for card two.' },
    { id: 3, title: 'Card Three', description: 'This is the description for card three.' },
    { id: 4, title: 'Card Four', description: 'This is the description for card four.' },
  ];

  return (
    <View style={styles.container}>
      

      <ScrollView contentContainerStyle={styles.scrollContainer}>
        {feedData.map((item) => (
          <View key={item.id} style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardDescription}>{item.description}</Text>
          </View>
        ))}
      </ScrollView>

      <TouchableOpacity onPress={navigateToFeedScreenDetail} style={styles.button}>
        <Text  style={styles.buttonText}>FeedScreen</Text>
      </TouchableOpacity>
    </View>
  );
};

export default FeedScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 16,
    paddingTop: 40,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111827',
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  cardDescription: {
    fontSize: 14,
    color: '#4B5563',
  },
  button: {
    backgroundColor: '#3B82F6',
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    marginHorizontal: 40,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
