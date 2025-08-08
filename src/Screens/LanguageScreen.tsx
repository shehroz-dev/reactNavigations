import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import React from 'react';
import { useNavigation ,StackActions } from '@react-navigation/native';
import CountryScreen from '../Screens/CountryScreen';
const languageData = [
  {
    country: 'France',
    description: 'French is the official language of France and is widely spoken across the country. It is known for its rich literature and historical influence on arts and diplomacy.',
  },
  {
    country: 'Japan',
    description: 'Japanese is the national language of Japan. It uses a combination of Kanji and Kana scripts and has deep cultural roots in literature, media, and everyday communication.',
  },
  
];

const LanguageScreen = () => {
  const navigation = useNavigation<any>();
     
       const navigateToCountryScreen = () => {
         navigation.dispatch(
           StackActions.push('ScreenStack', {
             screen: 'Screens',
             params: {
               component: CountryScreen,
             },
           }),
         );
       };
  return (
    <ScrollView contentContainerStyle={styles.scrollContent} style={styles.container}>
      {languageData.map((item, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.country}>{item.country}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      ))}

      {/* Button at the end */}
      <View style={styles.buttonWrapper}>
        <TouchableOpacity  onPress={navigateToCountryScreen}
          style={styles.button}
         
        >
          <Text style={styles.buttonText}>Go to Country Screen</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default LanguageScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 3,
  },
  country: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    color: '#555',
    marginBottom: 12,
  },
  buttonWrapper: {
    marginTop: 10,
    alignItems: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    elevation: 2,
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});
