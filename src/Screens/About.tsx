import { StyleSheet, Text, View, ScrollView } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';

const About = () => {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>About Our App</Text>

        <Text style={styles.description}>
          Discover attractions, plan your adventures, and explore the world like never before. Our app is designed to help you uncover hidden gems and top tourist spots easily.
        </Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🌟 Mission</Text>
          <Text style={styles.sectionText}>
            To empower travelers with smart tools and curated content that makes exploration effortless and enjoyable.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📌 What We Offer</Text>
          <Text style={styles.bullet}>• Seamless place discovery</Text>
          <Text style={styles.bullet}>• Personalized recommendations</Text>
          <Text style={styles.bullet}>• User-friendly design and offline support</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📩 Contact Us</Text>
          <Text style={styles.sectionText}>
            Have questions or feedback? Reach us at:
            {'\n'}support@travelapp.com
          </Text>
        </View>

        <Text style={styles.footer}>Happy Exploring 🌍</Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default About;

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    color: '#4B5563',
    lineHeight: 24,
    marginBottom: 20,
  },
  section: {
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 8,
  },
  sectionText: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 22,
  },
  bullet: {
    fontSize: 16,
    color: '#374151',
    paddingLeft: 10,
    marginBottom: 5,
  },
  footer: {
    marginTop: 30,
    textAlign: 'center',
    fontSize: 16,
    color: '#6B7280',
  },
});
