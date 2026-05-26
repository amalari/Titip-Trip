import React, { useRef } from 'react';
import { View, TextInput, StyleSheet } from 'react-native';

export interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export function OtpInput({ value, onChange, disabled = false }: OtpInputProps) {
  const inputRefs = [
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
    useRef<any>(null),
  ];

  const handleChangeText = (text: string, index: number) => {
    const cleaned = text.replace(/[^0-9]/g, '');
    const newOtp = [...value];
    newOtp[index] = cleaned;
    onChange(newOtp);

    // Auto-focus next field
    if (cleaned && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyPress = (e: any, index: number) => {
    if (e.nativeEvent.key === 'Backspace') {
      const newOtp = [...value];
      if (value[index]) {
        newOtp[index] = '';
        onChange(newOtp);
        if (index > 0) {
          inputRefs[index - 1].current?.focus();
        }
      } else if (index > 0) {
        newOtp[index - 1] = '';
        onChange(newOtp);
        inputRefs[index - 1].current?.focus();
      }
    }
  };

  return (
    <View style={styles.container}>
      {value.map((val, idx) => (
        <TextInput
          key={idx}
          ref={inputRefs[idx]}
          style={[styles.input, disabled && styles.disabled]}
          value={val}
          onChangeText={(text) => handleChangeText(text, idx)}
          onKeyPress={(e) => handleKeyPress(e, idx)}
          keyboardType="number-pad"
          maxLength={1}
          editable={!disabled}
          selectTextOnFocus
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  input: {
    width: 48,
    height: 56,
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 20,
    color: '#181c1c',
    backgroundColor: '#ebefee',
    borderWidth: 1,
    borderColor: '#bdc9c8',
    borderRadius: 8,
  },
  disabled: {
    opacity: 0.5,
  },
});
