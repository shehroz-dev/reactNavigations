import { StyleSheet, Text, View, TextInput, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation ,StackActions } from '@react-navigation/native';
import LanguageScreen from '../Screens/LanguageScreen';
const Search = () => {
    const navigation = useNavigation<any>();
     
       const navigateToLanguageScreen = () => {
         navigation.dispatch(
           StackActions.push('ScreenStack', {
             screen: 'Screens',
             params: {
               component: LanguageScreen,
             },
           }),
         );
       };
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Discover Attractions</Text>

      <TextInput
        placeholder="Search places, landmarks, or cities"
        placeholderTextColor="#999"
        style={styles.searchBar}
      />

      <ScrollView style={styles.scrollArea} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Popular Searches</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Eiffel Tower</Text>
          <Text style={styles.cardSubtitle}>Paris, France</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Taj Mahal</Text>
          <Text style={styles.cardSubtitle}>Agra, India</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Great Wall</Text>
          <Text style={styles.cardSubtitle}>China</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Statue of Liberty</Text>
          <Text style={styles.cardSubtitle}>New York, USA</Text>
        </View>
      </ScrollView>

      {/* Language Button at the end */}
      <TouchableOpacity onPress={navigateToLanguageScreen} style={styles.languageButton}>
        <Text style={styles.languageButtonText} >Language</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Search;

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
    marginBottom: 15,
  },
  searchBar: {
    backgroundColor: '#E5E7EB',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
    color: '#111827',
  },
  scrollArea: {
    marginTop: 30,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 20,
    padding: 16,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 4,
  },
  languageButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  languageButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
