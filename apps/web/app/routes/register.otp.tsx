import React, { useState, useEffect } from 'react';
import type { MetaFunction, LoaderFunctionArgs } from "react-router";
import { useNavigate, useLoaderData, useFetcher } from 'react-router';
import { db } from '../db/db.server';
import { otps, users } from '../db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { OtpInput } from '@titiptrip/ui';

import { sendWhatsAppMessage } from '@titiptrip/shared';

export const meta: MetaFunction = () => {
  return [
    { title: "Verify Code - TitipTrip" },
    { name: "description", content: "Enter the secure code sent to your phone." },
  ];
};

export async function loader({ request }: LoaderFunctionArgs) {
  const url = new URL(request.url);
  const phone = url.searchParams.get("phone") || "";
  
  // Format masked number for display (e.g., "+62 812-XXXX-5678")
  let maskedPhone = phone;
  if (phone.length > 7) {
    maskedPhone = `${phone.slice(0, 3)} ${phone.slice(3, 6)}-XXXX-${phone.slice(-4)}`;
  }
  
  return { phone, maskedPhone };
}

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const phone = formData.get("phone") as string;
  const intent = formData.get("intent") as string;

  // Handle Resend Request
  if (intent === "resend") {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // 5 minutes expiration

    try {
      // 1. Save new OTP to database
      await db.insert(otps).values({
        phone,
        code,
        expiresAt,
        verified: false,
      });

      // 2. Send via Fonnte WA API
      const waMessage = `Kode OTP Baru TitipTrip Anda adalah: ${code}. Rahasiakan kode ini dari siapapun. Berlaku selama 5 menit.`;
      const waResponse = await sendWhatsAppMessage(phone, waMessage);

      if (!waResponse.success) {
        return { error: `Failed to resend WhatsApp OTP: ${waResponse.error}` };
      }
      return { successResend: true };
    } catch (err: any) {
      return { error: err.message || "Failed to resend code." };
    }
  }

  // Handle Verification Request
  const code = formData.get("code") as string;
  try {
    // 1. Query the database for the active unverified OTP
    const latestOtp = await db.query.otps.findFirst({
      where: and(
        eq(otps.phone, phone),
        eq(otps.code, code),
        eq(otps.verified, false)
      ),
      orderBy: desc(otps.createdAt),
    });

    if (!latestOtp) {
      return { error: "Incorrect verification code." };
    }

    if (new Date() > latestOtp.expiresAt) {
      return { error: "Verification code has expired." };
    }

    // 2. Mark OTP as verified
    await db.update(otps)
      .set({ verified: true })
      .where(eq(otps.id, latestOtp.id));

    // 3. Upsert user in the users table
    const existingUser = await db.query.users.findFirst({
      where: eq(users.phone, phone),
    });

    if (!existingUser) {
      await db.insert(users).values({
        phone,
      });
    }

    return { success: true };
  } catch (err: any) {
    console.error("OTP verify error:", err);
    return { error: err.message || "An unexpected error occurred during verification." };
  }
}

export default function RegisterOtpScreen() {
  const navigate = useNavigate();
  const { phone, maskedPhone } = useLoaderData<typeof loader>();
  const fetcher = useFetcher<{ success?: boolean; successResend?: boolean; error?: string }>();
  
  const [otp, setOtp] = useState(['', '', '', '', '', '']);
  const [timer, setTimer] = useState(59);
  const [showError, setShowError] = useState(false);
  const [showResendSuccess, setShowResendSuccess] = useState(false);

  const isVerifying = fetcher.state === "submitting" && fetcher.formData?.get("intent") !== "resend";
  const isVerified = !!fetcher.data?.success;

  // Countdown timer for resending OTP
  useEffect(() => {
    if (timer <= 0) return;
    const intervalId = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timer]);

  // Sync action output
  useEffect(() => {
    if (fetcher.data?.success) {
      setTimeout(() => {
        navigate('/');
      }, 1200);
    } else if (fetcher.data?.successResend) {
      setShowResendSuccess(true);
      const timerId = setTimeout(() => setShowResendSuccess(false), 4000);
      return () => clearTimeout(timerId);
    } else if (fetcher.data?.error) {
      setShowError(true);
    }
  }, [fetcher.data, navigate]);

  const handleVerifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowError(false);
    
    const code = otp.join('');
    fetcher.submit(
      { phone, code },
      { method: 'post' }
    );
  };

  const handleResend = () => {
    setTimer(59);
    setOtp(['', '', '', '', '', '']);
    setShowError(false);
    fetcher.submit(
      { phone, intent: 'resend' },
      { method: 'post' }
    );
  };

  const allFilled = otp.every((val) => val !== '');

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
        <h1 className="font-display text-lg font-bold text-[#006565]">Verification</h1>
        <div className="w-10" />
      </header>

      {/* Main Content Container */}
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto px-4 pt-8 pb-12 z-10">
        {showResendSuccess && (
          <div className="mb-4 bg-emerald-50 border border-emerald-100 text-emerald-800 text-xs font-semibold px-4 py-2.5 rounded-lg flex items-center gap-1.5 justify-center shadow-sm animate-fade-in">
            <span>✓</span>
            <span>A new verification code has been dispatched.</span>
          </div>
        )}

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#f0faf9] border border-[#d5f2ef] text-[#006565] mb-4 text-2xl font-bold">
            🔒
          </div>
          <h2 className="font-display text-3xl font-bold text-[#181c1c] mb-2">Enter Secure Code</h2>
          <p className="text-[#3e4949] text-base leading-relaxed">
            We've sent a 6-digit code to <br />
            <span className="font-bold text-[#181c1c]">{maskedPhone || "+62 812-XXXX-9900"}</span>
          </p>
        </div>

        <form onSubmit={handleVerifySubmit} className="flex-1 flex flex-col justify-between">
          <div className="space-y-6">
            {/* Input Panel */}
            <div className="bg-[#f6faf9]/70 backdrop-blur-md border border-[#bdc9c8]/30 rounded-xl p-6 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
              <OtpInput value={otp} onChange={setOtp} disabled={isVerifying || isVerified} />

              {/* Error Message */}
              {(showError || fetcher.data?.error) && (
                <div className="mt-4 flex items-center justify-center gap-1.5 text-red-500 text-xs font-semibold">
                  <span>⚠️</span>
                  <span>{fetcher.data?.error || "Incorrect code. Please try again."}</span>
                </div>
              )}
            </div>

            {/* Resend actions */}
            <div className="flex flex-col items-center gap-3 text-center text-sm text-[#3e4949]">
              {timer > 0 ? (
                <div className="flex items-center gap-2">
                  <span>⏱️</span>
                  <span>
                    Resend code in <span className="text-[#006565] font-bold">{timer < 10 ? `00:0${timer}` : `00:${timer}`}</span>
                  </span>
                </div>
              ) : (
                <button 
                  type="button" 
                  onClick={handleResend}
                  className="h-10 px-4 bg-[#f0faf9] border border-[#d5f2ef] rounded-xl text-[#006565] font-bold text-xs hover:bg-[#d5f2ef] transition-colors"
                >
                  Resend Code
                </button>
              )}

              <button 
                type="button" 
                onClick={() => navigate('/register')}
                className="text-xs hover:text-[#006565] transition-colors underline underline-offset-4 decoration-[#bdc9c8]"
              >
                Change phone number
              </button>
            </div>
          </div>

          <div className="mt-auto pt-8">
            <button
              type="submit"
              disabled={!allFilled || isVerifying || isVerified}
              className={`w-full h-12 rounded-full flex items-center justify-center text-sm font-semibold uppercase tracking-wider shadow-lg transition-all duration-200 ${
                isVerified 
                  ? 'bg-emerald-600 text-white' 
                  : allFilled && !isVerifying
                  ? 'bg-[#006565] text-white hover:bg-[#004f4f] active:scale-[0.98]' 
                  : 'bg-[#ebefee] text-[#bdc9c8] cursor-not-allowed'
              }`}
            >
              {isVerifying ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Verifying...
                </span>
              ) : isVerified ? (
                <span>✓ Verified</span>
              ) : (
                <span>Verify Identity</span>
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

