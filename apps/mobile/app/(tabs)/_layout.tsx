import React from 'react';
import { Tabs } from 'expo-router';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#0ea5e9', // brand sky-500
        tabBarInactiveTintColor: '#64748b',
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#e2e8f0',
          height: 60,
          paddingBottom: 8,
          paddingTop: 8,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          headerTitle: 'TitipTrip',
        }}
      />
      <Tabs.Screen
        name="trips"
        options={{
          title: 'Explore Trips',
          headerTitle: 'Active Jastip & Trips',
        }}
      />
    </Tabs>
  );
}
