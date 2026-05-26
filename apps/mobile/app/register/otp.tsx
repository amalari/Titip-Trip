import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { Button } from '@titiptrip/ui';

export default function RegisterOtpScreen() {
  const router = useRouter();
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [showError, setShowError] = useState(false);

  const inputRefs = [
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
    useRef<TextInput>(null),
  ];

  // Countdown timer for resending OTP
  useEffect(() => {
    if (timer <= 0) return;
    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timer]);

  // Handle single digit inputs and focus shift
  const handleInputChange = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    const newOtp = [...otp];
    newOtp[index] = cleaned;
    setOtp(newOtp);

    // Auto-focus next input
    if (cleaned && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  // Handle backspace deleting previous input
  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
      const newOtp = [...otp];
      newOtp[index - 1] = '';
      setOtp(newOtp);
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = () => {
    setIsVerifying(true);
    setShowError(false);

    // Mock verification api call
    setTimeout(() => {
      setIsVerifying(false);
      const code = otp.join('');
      if (code === '123456' || code.length === 6) { // allow any 6 digits for testing
        setIsVerified(true);
        // Navigate to dashboard/tab area after success animation
        setTimeout(() => {
          router.replace('/(tabs)');
        }, 1200);
      } else {
        setShowError(true);
      }
    }, 1500);
  };

  const handleResend = () => {
    setTimer(59);
    setOtp(['', '', '', '', '', '']);
    inputRefs[0].current?.focus();
  };

  const allFilled = otp.every((val) => val !== '');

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
          <Text className="text-slate-900 text-lg font-bold">Verification</Text>
          <View className="w-10" /> {/* Spacer */}
        </View>

        <ScrollView contentContainerStyle={{ flexGrow: 1 }} className="flex-1 px-5 pt-8">
          {/* Header section */}
          <View className="items-center mb-8 text-center">
            <View className="w-16 h-16 rounded-full bg-sky-50 border border-sky-100 items-center justify-center mb-4">
              <Text className="text-sky-600 text-3xl font-bold">🔒</Text>
            </View>
            <Text className="text-slate-950 text-2xl font-black tracking-tight mb-2">Enter Secure Code</Text>
            <Text className="text-slate-500 text-sm text-center leading-relaxed">
              We've sent a 6-digit code to{'\n'}
              <Text className="font-bold text-slate-800">+62 812-XXXX-9900</Text>
            </Text>
          </View>

          {/* OTP inputs container */}
          <View className="flex-row justify-between gap-2 mb-6">
            {otp.map((val, idx) => (
              <TextInput
                key={idx}
                ref={inputRefs[idx]}
                value={val}
                onChangeText={(text) => handleInputChange(text, idx)}
                onKeyPress={(e) => handleKeyPress(e, idx)}
                keyboardType="number-pad"
                maxLength={1}
                className="flex-1 h-14 bg-white border border-slate-200 rounded-xl text-center text-xl font-bold text-slate-900 shadow-sm"
              />
            ))}
          </View>

          {/* Error Message */}
          {showError && (
            <View className="flex-row items-center justify-center gap-1.5 mb-6">
              <Text className="text-red-500 text-xs font-bold">⚠️</Text>
              <Text className="text-red-500 text-xs font-semibold">Incorrect code. Please try again.</Text>
            </View>
          )}

          {/* Resend details */}
          <View className="items-center gap-4 mb-8">
            {timer > 0 ? (
              <View className="flex-row items-center gap-2">
                <Text className="text-slate-400 text-sm">⏱️</Text>
                <Text className="text-slate-500 text-sm">
                  Resend code in <Text className="text-sky-500 font-bold">{timer < 10 ? `00:0${timer}` : `00:${timer}`}</Text>
                </Text>
              </View>
            ) : (
              <TouchableOpacity onPress={handleResend} className="h-10 px-4 items-center justify-center rounded-xl bg-sky-50 border border-sky-100 active:bg-sky-100">
                <Text className="text-sky-600 font-bold text-sm">Resend Code</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => router.replace('/register')} className="active:opacity-60">
              <Text className="text-slate-500 text-sm underline decoration-slate-300">Change phone number</Text>
            </TouchableOpacity>
          </View>

          {/* Spacer */}
          <View className="flex-1" />

          {/* Action Button */}
          <View className="pb-6">
            <TouchableOpacity
              onPress={handleVerify}
              disabled={!allFilled || isVerifying || isVerified}
              className={`w-full h-12 rounded-xl items-center justify-center shadow-sm ${
                isVerified 
                  ? 'bg-emerald-500' 
                  : allFilled 
                  ? 'bg-sky-500 active:bg-sky-600' 
                  : 'bg-slate-200'
              }`}
            >
              {isVerifying ? (
                <ActivityIndicator color="#ffffff" size="small" />
              ) : isVerified ? (
                <Text className="text-white font-bold text-base">✓ Verified</Text>
              ) : (
                <Text className={`font-bold text-base ${allFilled ? 'text-white' : 'text-slate-400'}`}>
                  Verify Identity
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
