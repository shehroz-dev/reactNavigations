import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import MainStack from './src/navigator/MainStack'
import { NavigationContainer } from '@react-navigation/native'
const App = () => {
  return (
    <NavigationContainer>
    <MainStack/>

    </NavigationContainer>
  )
}

export default App

const styles = StyleSheet.create({})