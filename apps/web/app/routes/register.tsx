import React, { useState } from 'react';
import type { MetaFunction } from "react-router";
import { useNavigate, Form, redirect, useActionData, useNavigation } from 'react-router';
import { db } from '../db/db.server';
import { otps } from '../db/schema';
import { registerPhone, sendWhatsAppMessage } from '@titiptrip/shared';

export const meta: MetaFunction = () => {
  return [
    { title: "Register - TitipTrip" },
    { name: "description", content: "Enter your phone number to get started with TitipTrip." },
  ];
};

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const rawPhone = formData.get("phone") as string;
  // Clean phone number format for API consumption (remove spaces, etc.)
  const cleanPhone = rawPhone.replace(/\s+/g, '');

  // Generate 6-digit secure OTP code
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiration

  try {
    // 1. Save the OTP record inside the Neon database
    await db.insert(otps).values({
      phone: cleanPhone,
      code,
      expiresAt,
      verified: false,
    });

    // 2. Dispatch the WhatsApp message via Fonnte
    const waMessage = `Kode OTP TitipTrip Anda adalah: ${code}. Rahasiakan kode ini dari siapapun. Berlaku selama 5 menit.`;
    const waResponse = await sendWhatsAppMessage(cleanPhone, waMessage);

    if (!waResponse.success) {
      console.error("Fonnte Send Error:", waResponse.error);
      return { error: `Failed to dispatch WhatsApp OTP: ${waResponse.error}` };
    }

    // 3. Redirect to the OTP input view
    return redirect(`/register/otp?phone=${encodeURIComponent(cleanPhone)}`);
  } catch (err: any) {
    console.error("Auth action error:", err);
    return { error: err.message || "An unexpected database or connection error occurred." };
  }
}


export default function RegisterScreen() {
  const navigate = useNavigate();
  const actionData = useActionData<{ error?: string }>();
  const navigation = useNavigation();
  const [phoneNumber, setPhoneNumber] = useState('');
  const isSubmitting = navigation.state === "submitting";

  // Auto-format phone number layout (e.g., "812 3456 7890")
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '');
    let formatted = cleaned;
    if (cleaned.length > 3 && cleaned.length <= 7) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    } else if (cleaned.length > 7) {
      formatted = `${cleaned.slice(0, 3)} ${cleaned.slice(3, 7)} ${cleaned.slice(7, 11)}`;
    }
    setPhoneNumber(formatted);
  };

  return (
    <div className="flex-1 bg-[#f6faf9] text-[#181c1c] min-h-screen flex flex-col font-sans relative overflow-hidden">
      {/* Ambient Orb */}
      <div
        className="absolute -top-[100px] -right-[100px] w-[300px] h-[300px] rounded-full pointer-events-none z-0 animate-[pulse_8s_infinite_alternate]"
        style={{
          background: 'radial-gradient(circle, rgba(204, 251, 241, 0.4) 0%, rgba(204, 251, 241, 0) 70%)'
        }}
      />

      {/* TopAppBar */}
      <header className="bg-[#f6faf9]/80 backdrop-blur-md border-b border-[#bdc9c8]/30 sticky top-0 z-50 flex items-center justify-between px-4 w-full h-14">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center text-[#3e4949] hover:bg-[#e5e9e8] transition-colors w-10 h-10 rounded-full active:scale-95 opacity-80"
          aria-label="Go back"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
        </button>
        <h1 className="font-display text-lg font-bold text-[#006565]">Registration</h1>
        <button
          className="flex items-center justify-center text-[#3e4949] hover:bg-[#e5e9e8] transition-colors w-10 h-10 rounded-full active:scale-95 opacity-80"
          aria-label="Help"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
          </svg>
        </button>
      </header>

      {/* Main Content Container */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto px-4 pt-8 pb-12 z-10">
        <div className="mb-8">
          <h2 className="font-display text-3xl font-bold text-[#181c1c] mb-2">Get Started</h2>
          <p className="text-[#3e4949] text-base leading-relaxed">Enter your phone number to secure your account.</p>
        </div>

        <Form method="post" className="flex-1 flex flex-col justify-between">
          <div className="space-y-6 mb-6">
            {/* Input Panel (Glassmorphic Card) */}
            <div className="bg-[#f6faf9]/70 backdrop-blur-md border border-[#bdc9c8]/30 rounded-xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
              <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-wider text-[#3e4949] mb-2">
                Phone Number
              </label>

              <div className="flex items-center gap-3">
                {/* Country Code */}
                <button
                  type="button"
                  className="flex items-center justify-between w-24 h-12 px-3 bg-[#ebefee] border border-[#bdc9c8] rounded-lg text-[#181c1c] font-semibold hover:border-[#006565] transition-colors focus:outline-none focus:ring-2 focus:ring-[#006565]/20"
                >
                  <span className="text-base font-semibold">+62</span>
                  <svg className="w-4 h-4 text-[#3e4949]" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>

                {/* Phone Field */}
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={phoneNumber}
                  onChange={handlePhoneChange}
                  placeholder="812 3456 7890"
                  maxLength={13}
                  required
                  className="flex-1 h-12 px-4 bg-[#ebefee] border border-[#bdc9c8] rounded-lg text-[#181c1c] font-bold text-lg placeholder:text-[#6e7979]/50 focus:border-[#006565] focus:ring-2 focus:ring-[#006565]/20 focus:outline-none transition-colors"
                />
              </div>

              {/* Action Error Message */}
              {actionData?.error && (
                <div className="mt-3 flex items-center gap-1.5 text-red-500 text-xs font-semibold">
                  <span>⚠️</span>
                  <span>{actionData.error}</span>
                </div>
              )}

              {/* Trust Indicator badge */}
              <div className="mt-4 flex items-start gap-2 bg-[#f0f4f3] border border-[#bdc9c8]/20 p-3 rounded-lg">
                <svg className="w-4 h-4 text-[#006565] mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M2.166 4.9L10 1.154l7.834 3.746a1 1 0 01.616.92v5.334c0 4.137-2.612 7.828-6.52 9.24l-.93.336a1 1 0 01-.655 0l-.93-.336c-3.908-1.412-6.52-5.103-6.52-9.24V5.82a1 1 0 01.616-.92zM10 3.042L4 5.914v4.236c0 3.064 1.838 5.86 4.684 7.027A18.067 18.067 0 0010 17.58a18.067 18.067 0 001.316-.403C14.162 16.01 16 13.214 16 10.15V5.914l-6-2.872z" clipRule="evenodd" />
                </svg>
                <p className="text-xs text-[#3e4949] leading-normal">
                  Your number is used for algorithmic verification. We never share your data.
                </p>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-[#006565] text-white rounded-full font-semibold text-sm uppercase tracking-wider hover:bg-[#004f4f] transition-all shadow-lg shadow-[#006565]/20 active:scale-[0.98] flex items-center justify-center disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Continue"}
            </button>
          </div>
        </Form>

      </main>
    </div>
  );
}

