import React, { useRef, useEffect } from 'react';

export interface OtpInputProps {
  value: string[];
  onChange: (value: string[]) => void;
  disabled?: boolean;
}

export function OtpInput({ value, onChange, disabled = false }: OtpInputProps) {
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  // Auto-focus first input on mount
  useEffect(() => {
    inputRefs[0].current?.focus();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const cleaned = e.target.value.replace(/[^0-9]/g, '');
    const newOtp = [...value];
    newOtp[index] = cleaned;
    onChange(newOtp);

    // Auto-focus next input
    if (cleaned && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      e.preventDefault();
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

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/[^0-9]/g, '').slice(0, 6);
    if (pastedData.length > 0) {
      const newOtp = [...value];
      for (let i = 0; i < 6; i++) {
        newOtp[i] = pastedData[i] || '';
      }
      onChange(newOtp);

      const focusIndex = Math.min(pastedData.length, 5);
      inputRefs[focusIndex].current?.focus();
    }
  };

  return (
    <div className="flex justify-between gap-2" dir="ltr">
      {value.map((val, idx) => (
        <input
          key={idx}
          ref={inputRefs[idx]}
          type="text"
          value={val}
          onChange={(e) => handleInputChange(e, idx)}
          onKeyDown={(e) => handleKeyDown(e, idx)}
          onPaste={handlePaste}
          onFocus={(e) => e.target.select()}
          maxLength={1}
          required
          disabled={disabled}
          className="w-12 h-14 text-center font-bold text-xl text-[#181c1c] bg-[#ebefee] border border-[#bdc9c8] rounded-lg focus:border-[#006565] focus:ring-2 focus:ring-[#006565]/20 focus:outline-none transition-all shadow-sm disabled:opacity-50"
        />
      ))}
    </div>
  );
}
