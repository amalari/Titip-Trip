import React from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import { useTrips } from '@titiptrip/shared';
import { Button } from '@titiptrip/ui';

export default function TripsScreen() {
  const { data: trips, isLoading } = useTrips();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator size="large" color="#0ea5e9" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-slate-50 p-4">
      <FlatList
        data={trips}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View className="bg-white border border-slate-200 rounded-2xl p-5 mb-4 shadow-sm">
            <View className="flex-row items-center justify-between mb-3">
              <View className="bg-emerald-50 px-2.5 py-1 rounded-full">
                <Text className="text-emerald-700 text-xs font-bold uppercase tracking-wider">
                  {item.jastipFee > 0 ? "Jastip" : "Open Trip"}
                </Text>
              </View>
              <Text className="text-slate-500 text-xs">
                {new Date(item.departureDate).toLocaleDateString()}
              </Text>
            </View>
            
            <Text className="text-slate-900 text-lg font-bold mb-3">{item.destination}</Text>
            
            <View className="flex-row items-center justify-between pt-3 border-t border-slate-100">
              <View>
                <Text className="text-slate-500 text-xs font-semibold">Commision Fee</Text>
                <Text className="text-slate-900 text-lg font-black">${item.jastipFee.toFixed(2)}</Text>
              </View>
              <Button 
                label="Offer Deal" 
                variant="secondary" 
                className="px-4 py-2" 
                onPress={() => console.log('Deal offered for ', item.id)}
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}
