/**
 * MainTabNavigator
 * Bottom tab navigation for main screens: Map, Upload, Profile
 * Requirement: 13
 */

import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {MapScreen} from '../screens/MapScreen';
import {UploadScreen} from '../screens/UploadScreen';
import {ProfileScreen} from '../screens/ProfileScreen';
import type {MainTabsParamList} from '../types/navigation';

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
        },
        tabBarActiveTintColor: '#9D5BD2', // Purple for active tab
        tabBarInactiveTintColor: '#999999',
      })}>
      <Tab.Screen
        name="Map"
        component={MapScreen}
        options={{
          tabBarLabel: 'Map',
          tabBarIcon: () => null, // TODO: Add map pin icon in task 12
        }}
      />
      <Tab.Screen
        name="Upload"
        component={UploadScreen}
        options={{
          tabBarLabel: 'Upload',
          tabBarIcon: () => null, // TODO: Add camera icon in task 12
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: () => null, // TODO: Add user profile icon in task 12
        }}
      />
    </Tab.Navigator>
  );
};
