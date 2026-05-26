import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { Button } from '@titiptrip/ui';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-slate-50">
      <View className="p-6 items-center">
        {/* Banner Card */}
        <View className="w-full bg-sky-500 rounded-3xl p-6 mb-6 shadow-md shadow-sky-500/20">
          <Text className="text-white text-3xl font-black tracking-tight leading-tight">
            Earn money while you travel
          </Text>
          <Text className="text-sky-100 text-sm mt-2 mb-4 leading-normal">
            Request Jastip purchases or setup an Open Trip. AI matches you with users seamlessly.
          </Text>
          <Button 
            label="Post Jastip Request" 
            variant="secondary" 
            className="bg-white text-sky-600 self-start"
            onPress={() => console.log('Post request')} 
          />
        </View>

        {/* Feature Highlights */}
        <View className="w-full bg-white rounded-2xl p-5 mb-6 border border-slate-200">
          <Text className="text-slate-900 text-lg font-bold mb-3">AI Matching engine</Text>
          <Text className="text-slate-600 text-sm leading-relaxed">
            Our system scans traveler itineraries and links them with shopper requests to calculate optimized routes and pricing dynamically.
          </Text>
        </View>

        {/* Action Button to Next Tab */}
        <Button 
          label="Explore Available Trips" 
          variant="primary" 
          className="w-full"
          onPress={() => router.push('/trips')} 
        />
      </View>
    </ScrollView>
  );
}
