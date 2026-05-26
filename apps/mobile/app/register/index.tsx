import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Image, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@titiptrip/ui';

export default function RegisterPhoneScreen() {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState('');

  // Auto-format phone number layout (e.g., "812 3456 7890")
  const handlePhoneChange = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 3 && cleaned.length <= 7) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    } else if (cleaned.length > 7) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3, 7)} ${cleaned.slice(7, 11)}`;
    }
    setPhoneNumber(formatted);
  };

  const handleContinue = () => {
    // In a real app, send OTP trigger request
    router.push('/register/otp');
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Top App Bar */}
        <View className="h-14 px-4 border-b border-slate-200/50 flex-row items-center justify-between bg-white">
          <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center rounded-full active:opacity-60">
            <Text className="text-slate-700 text-lg font-bold">←</Text>
          </TouchableOpacity>
          <Text className="text-slate-900 text-lg font-bold">Registration</Text>
          <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full active:opacity-60">
            <Text className="text-slate-600 text-lg font-bold">?</Text>
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-5 pt-8">
          {/* Header Title */}
          <View className="mb-8">
            <Text className="text-slate-950 text-2xl font-black tracking-tight mb-2">Get Started</Text>
            <Text className="text-slate-500 text-sm">Enter your phone number to secure your account.</Text>
          </View>

          {/* Form Card (Glassmorphic Tonal Card) */}
          <View className="bg-white border border-slate-200 rounded-3xl p-6 shadow-sm mb-6">
            <Text className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-2">Phone Number</Text>
            
            <View className="flex-row items-center gap-3">
              {/* Country Code Selection */}
              <TouchableOpacity className="h-12 w-20 bg-slate-100 rounded-xl border border-slate-200 flex-row items-center justify-center gap-1 active:bg-slate-200">
                <Text className="text-slate-900 font-bold text-base">+62</Text>
                <Text className="text-slate-500 text-xs">▼</Text>
              </TouchableOpacity>

              {/* Input Field */}
              <View className="flex-1 h-12 bg-slate-100 rounded-xl border border-slate-200 px-4 justify-center">
                <TextInput
                  value={phoneNumber}
                  onChangeText={handlePhoneChange}
                  placeholder="812 3456 7890"
                  placeholderTextColor="#94a3b8"
                  keyboardType="phone-pad"
                  textContentType="telephoneNumber"
                  maxLength={13}
                  className="text-slate-900 font-bold text-lg p-0"
                />
              </View>
            </View>

            {/* Trust Footer Message */}
            <View className="mt-4 flex-row items-start gap-2 bg-sky-50 border border-sky-100 p-3 rounded-xl">
              <Text className="text-sky-600 text-sm font-bold">🛡️</Text>
              <Text className="flex-1 text-sky-800 text-xs leading-relaxed">
                Your number is used for algorithmic verification. We never share your data.
              </Text>
            </View>
          </View>

          {/* Spacer */}
          <View className="flex-1" />

          {/* Actions Footer */}
          <View className="mt-auto pb-6 space-y-6">
            <Button
              label="Continue"
              variant="primary"
              className="w-full"
              onPress={handleContinue}
            />

            {/* Social Authentication Alternatives */}
            <View className="items-center">
              <View className="flex-row items-center w-full mb-6">
                <View className="flex-1 h-[1px] bg-slate-200" />
                <Text className="px-4 text-slate-400 text-xs font-semibold uppercase tracking-wider bg-slate-50">
                  Or continue with
                </Text>
                <View className="flex-1 h-[1px] bg-slate-200" />
              </View>

              <View className="flex-row gap-4 justify-center">
                <TouchableOpacity className="w-14 h-14 bg-white border border-slate-200 rounded-full items-center justify-center shadow-sm active:bg-slate-50">
                  <Image
                    source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCSmEEbw1QASrJxn4dEM-RnBu2gFr_TvoduaeHjdZvDvgcVzE7s6agvvYIK_nF6v7fVLKT7XFubE91BOV0-RpO_YusiorId2O8GawhhL4WHb4o2D4TgXUxDSGFPYC1LSJbNzsj5R11YIuzpLCk4MKyg72k9ODkGEvA4oeKg8XqSLeC3Gryi1ewcpW5t3izgUbWoJbYwUZM1S5M7O9w_BS7mi734QsN4JZ6TRJq7gd4AvjsNIuU2lT6Jba0oclBCUIL_qFAmI4y5BugH' }}
                    className="w-6 h-6"
                  />
                </TouchableOpacity>

                <TouchableOpacity className="w-14 h-14 bg-white border border-slate-200 rounded-full items-center justify-center shadow-sm active:bg-slate-50">
                  <Text className="text-slate-900 text-xl font-black"></Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
