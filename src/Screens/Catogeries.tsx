import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const categoriesData = [
  { title: 'Historical' },
  { title: 'Nature' },
  { title: 'Beaches' },
  { title: 'Mountains' },
  { title: 'Museums' },
];

const Catogeries = () => {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Explore Categories</Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        {categoriesData.map((item, index) => (
          <TouchableOpacity key={index} style={styles.card}>
            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

export default Catogeries;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 30,
    paddingHorizontal: 20,
    marginBottom: 16,
    elevation: 3,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cardText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
  },
});
