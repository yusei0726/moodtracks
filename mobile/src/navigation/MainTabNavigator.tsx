/**
 * MainTabNavigator
 * Bottom tab navigation for main screens: Map, Upload, Profile
 * Requirement: 13
 */

import React from 'react';
import {Image} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {MapScreen} from '../screens/MapScreen';
import {UploadScreen} from '../screens/UploadScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import type {MainTabsParamList} from '../types/navigation';

// Tab bar icons
const mapIcon = require('../assets/icons/map.png');
const uploadIcon = require('../assets/icons/upload.png');
const userIcon = require('../assets/icons/user.png');

const Tab = createBottomTabNavigator<MainTabsParamList>();

/**
 * MainTabNavigator component
 * Provides bottom tab navigation with 3 tabs: Map, Upload, Profile
 */
export const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1A1A1D',
          borderTopColor: '#333333',
          borderTopWidth: 1,
          height: 90, // Increased height to accommodate home indicator
          paddingBottom: 20, // Extra padding for home indicator
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarActiveTintColor: '#9D5BD2', // Purple for active tab
        tabBarInactiveTintColor: '#999999',
      })}>
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: ({focused}) => (
            <Image
              source={mapIcon}
              style={{
                width: 32,
                height: 32,
                tintColor: focused ? '#9D5BD2' : '#999999',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Upload"
        component={UploadScreen}
        options={{
          tabBarLabel: 'Upload',
          tabBarIcon: ({focused}) => (
            <Image
              source={uploadIcon}
              style={{
                width: 32,
                height: 32,
                tintColor: focused ? '#9D5BD2' : '#999999',
              }}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({focused}) => (
            <Image
              source={userIcon}
              style={{
                width: 32,
                height: 32,
                tintColor: focused ? '#9D5BD2' : '#999999',
              }}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
};
