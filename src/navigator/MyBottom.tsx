import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import Home from '../Screens/Home'
import Search from '../Screens/Search'
import Catogeries from '../Screens/Catogeries'
import Cart from '../Screens/Cart'
import Profile from '../Screens/Profile'
import imagePath from '../constants/imagePath'
import { moderateScale } from 'react-native-size-matters'
import { useNavigation } from '@react-navigation/native'
import LanguageScreen from '../Screens/LanguageScreen'
const Tab = createBottomTabNavigator()
const MyBottom = () => {
   
  return (
  <Tab.Navigator screenOptions={{headerShown:false}}>
    <Tab.Screen 
    options={()=>({
        tabBarIcon:({})=>{
            return(
                <Image 
               style={{width:moderateScale(24),height:moderateScale(24)}}
                source={imagePath.home}/>
            )
        }
    })}
 
    name='Home' component={Home}/>
    <Tab.Screen 
    options={()=>({
        tabBarIcon:({})=>{
            return(
                <Image 
               style={{width:moderateScale(24),height:moderateScale(24)}}
                source={imagePath.search}/>
            )
        }
    })}
    name='Setting' component={Search}/>
    {/* <Tab.Screen 
    options={()=>({
        tabBarIcon:({})=>{
            return(
                <Image 
               style={{width:moderateScale(24),height:moderateScale(24)}}
                source={imagePath.catogeries}/>
            )
        }
    })}
    name='Catogeries' component={Catogeries}/> */}
    {/* <Tab.Screen 
    options={()=>({
        tabBarIcon:({})=>{
            return(
                <Image 
               style={{width:moderateScale(24),height:moderateScale(24)}}
                source={imagePath.cart}/>
            )
        }
    })}
    
    name='Cart' component={Cart}/> */}
    <Tab.Screen
    options={()=>({
        tabBarIcon:({})=>{
            return(
                <Image 
               style={{width:moderateScale(24),height:moderateScale(24)}}
                source={imagePath.profile}/>
            )
        }
    })}
    name='Profile' component={Profile}/>

  </Tab.Navigator>
  )
}

export default MyBottom

const styles = StyleSheet.create({})