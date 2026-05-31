import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, Lock, ShieldCheck, HelpCircle, ChevronDown } from 'lucide-react';

interface MobileVerificationOtpProps {
  onBack: () => void;
  onVerifySuccess: (isBangladeshi: boolean) => void;
  lang: 'bn' | 'en';
}

interface Country {
  name: string;
  nameBn: string;
  code: string;
  flag: string;
  id: string;
}

const COUNTRIES: Country[] = [
  { name: 'Bangladesh', nameBn: 'বাংলাদেশ', code: '+880', flag: '🇧🇩', id: 'BD' },
  { name: 'United States', nameBn: 'যুক্তরাষ্ট্র', code: '+1', flag: '🇺🇸', id: 'US' },
  { name: 'United Kingdom', nameBn: 'যুক্তরাজ্য', code: '+44', flag: '🇬🇧', id: 'UK' },
  { name: 'Saudi Arabia', nameBn: 'সৌদি আরব', code: '+966', flag: '🇸🇦', id: 'SA' },
  { name: 'India', nameBn: 'ভারত', code: '+91', flag: '🇮🇳', id: 'IN' },
  { name: 'United Arab Emirates', nameBn: 'সংযুক্ত আরব আমিরাত', code: '+971', flag: '🇦🇪', id: 'AE' }
];

export default function MobileVerificationOtp({ onBack, onVerifySuccess, lang }: MobileVerificationOtpProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedCountry, setSelectedCountry] = useState<Country>(COUNTRIES[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);
  const [sendingCode, setSendingCode] = useState(false);
  const [isOtpState, setIsOtpState] = useState(false);
  const [timer, setTimer] = useState(59);
  const [showResend, setShowResend] = useState(false);
  const [otpValues, setOtpValues] = useState<string[]>(['1', '2', '3', '4', '5', '6']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isOtpState && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setShowResend(true);
    }
    return () => clearInterval(interval);
  }, [isOtpState, timer]);

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let cleaned = e.target.value.replace(/\D/g, '');
    
    // Auto strip leading zero (especially for Bangladesh numbers)
    if (selectedCountry.id === 'BD' && cleaned.startsWith('0')) {
      cleaned = cleaned.substring(1);
    }
    
    setPhoneNumber(cleaned.slice(0, 11));
  };

  const handleSendCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length < 6) return;
    setSendingCode(true);
    
    // Simulate high-speed SMS delivery
    setTimeout(() => {
      setSendingCode(false);
      setIsOtpState(true);
      setTimer(59);
      setShowResend(false);
      setOtpValues(['1', '2', '3', '4', '5', '6']);
    }, 1000);
  };

  const handleOtpChange = (index: number, val: string) => {
    const cleanedVal = val.replace(/\D/g, '');
    if (cleanedVal.length === 0) {
      const newOtp = [...otpValues];
      newOtp[index] = '';
      setOtpValues(newOtp);
      return;
    }

    const singleDigit = cleanedVal[cleanedVal.length - 1];
    const newOtp = [...otpValues];
    newOtp[index] = singleDigit;
    setOtpValues(newOtp);

    if (index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && otpValues[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpValues.some((v) => v === '')) return;
    
    // Trigger login success, pass whether it requires Bangladesh NID verification
    const isBangladeshi = selectedCountry.id === 'BD';
    onVerifySuccess(isBangladeshi);
  };

  const handleResendCode = () => {
    setTimer(59);
    setShowResend(false);
    setOtpValues(['', '', '', '', '', '']);
    inputRefs.current[0]?.focus();
  };

  const formattedTimer = () => {
    const min = '00';
    const sec = timer < 10 ? `0${timer}` : `${timer}`;
    if (lang === 'en') {
      return `${min}:${sec}`;
    }
    const bDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    const mapEnglishToBengali = (str: string) => {
      return str.split('').map((char) => {
        const parsed = parseInt(char);
        return isNaN(parsed) ? char : bDigits[parsed];
      });
    };
    return mapEnglishToBengali(`${min}:${sec}`).join('');
  };

  return (
    <div id="screen-mobile_verification_otp" className="screen-view min-h-screen bg-surface flex flex-col justify-between overflow-x-hidden">
      {/* AppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-white border-b border-surface-container-high h-14 flex justify-between items-center px-margin-mobile">
        <button 
          id="otp-back-btn" 
          className="active:scale-95 duration-200 p-2 -ml-2 rounded-full hover:bg-surface-container-low transition-colors cursor-pointer" 
          onClick={onBack}
        >
          <ArrowLeft size={22} className="text-primary" />
        </button>
        <h1 id="otp-header-title" className="font-title-lg text-title-lg text-primary truncate max-w-[240px] font-bold">
          {lang === 'bn' ? 'মোবাইল ভেরিফিকেশন' : 'Mobile Verification'}
        </h1>
        <div className="w-[38px]"></div>
      </header>

      <main className="mt-14 px-margin-mobile flex-grow flex flex-col justify-between pt-6 pb-20 max-w-sm mx-auto w-full">
        {/* Step dots */}
        <div className="flex flex-col items-center mb-6">
          <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
            <Lock size={24} />
          </div>
          <div className="flex gap-2 items-center mb-1">
            <div className={`h-1.5 rounded-full transition-all duration-300 ${!isOtpState ? 'w-6 bg-primary' : 'w-2 bg-outline-variant'}`}></div>
            <div className={`h-1.5 rounded-full transition-all duration-300 ${isOtpState ? 'w-6 bg-primary' : 'w-2 bg-outline-variant'}`}></div>
          </div>
          <p id="otp-step-label" className="text-xs font-bold text-on-surface-variant">
            {isOtpState 
              ? (lang === 'bn' ? 'ধাপ ২: ওটিপি কোড নিশ্চিত করুন' : 'Step 2: Enter Verification Code') 
              : (lang === 'bn' ? 'ধাপ ১: মোবাইল নম্বর লিখুন' : 'Step 1: Enter Phone Number')}
          </p>
        </div>

        {/* Form Container */}
        <div className="flex-grow flex flex-col justify-center">
          {!isOtpState ? (
            /* Part 1: Enter Phone Number with Country Dropdown */
            <form id="phone-form" onSubmit={handleSendCode} className="space-y-4">
              <div className="text-center mb-4">
                <h2 className="font-headline-md text-xl font-bold text-on-surface mb-1.5">
                  {lang === 'bn' ? 'আপনার ফোন নম্বর' : 'Your Phone Number'}
                </h2>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  {lang === 'bn' 
                    ? 'ই-আম বাজারে অ্যাকাউন্ট সুরক্ষিত রাখতে আপনার মোবাইল নম্বরটি ওটিপি কোডের মাধ্যমে যাচাই করা হবে।' 
                    : 'Your mobile number will be verified with an OTP code to secure your verified e-Mango account.'}
                </p>
              </div>

              {/* Country Picker dropdown widget */}
              <div className="space-y-2 relative">
                <label className="text-[11px] font-bold text-on-surface-variant ml-1">
                  {lang === 'bn' ? 'দেশ নির্বাচন করুন' : 'Select Country'}
                </label>
                <button
                  type="button"
                  onClick={() => setShowCountryDropdown(!showCountryDropdown)}
                  className="w-full h-12 bg-white border border-outline-variant rounded-xl px-4 flex justify-between items-center cursor-pointer hover:border-primary transition-all text-xs font-bold text-on-surface shadow-3xs"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-lg">{selectedCountry.flag}</span>
                    <span>{lang === 'bn' ? selectedCountry.nameBn : selectedCountry.name}</span>
                    <span className="text-on-surface-variant font-mono font-bold">({selectedCountry.code})</span>
                  </span>
                  <ChevronDown size={16} className={`text-on-surface-variant transition-transform ${showCountryDropdown ? 'rotate-180' : ''}`} />
                </button>

                {showCountryDropdown && (
                  <div className="absolute top-[72px] inset-x-0 bg-white border border-outline-variant rounded-xl z-50 shadow-lg max-h-48 overflow-y-auto divide-y divide-surface-container py-1">
                    {COUNTRIES.map((country) => (
                      <button
                        key={country.id}
                        type="button"
                        className="w-full text-left px-4 py-2.5 text-xs font-bold hover:bg-surface-container flex items-center gap-3 transition-colors text-on-surface"
                        onClick={() => {
                          setSelectedCountry(country);
                          setShowCountryDropdown(false);
                          setPhoneNumber('');
                        }}
                      >
                        <span className="text-base">{country.flag}</span>
                        <span className="flex-grow">{lang === 'bn' ? country.nameBn : country.name}</span>
                        <span className="text-on-surface-variant font-mono">{country.code}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold text-on-surface-variant ml-1">
                  {lang === 'bn' ? 'মোবাইল নম্বর লিখুন' : 'Enter Mobile Number'}
                </label>
                <div className="relative flex items-center shadow-xs">
                  <div className="absolute left-4 flex items-center gap-1 border-r border-outline-variant pr-3 h-6">
                    <span className="text-lg">{selectedCountry.flag}</span>
                    <span className="text-xs font-mono font-bold text-on-surface">{selectedCountry.code}</span>
                  </div>
                  <input
                    id="phone-input"
                    className="w-full h-12 pl-28 pr-4 bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all font-mono text-sm font-bold text-on-surface"
                    placeholder={selectedCountry.id === 'BD' ? '১৭১২৩৪৫৬৭৮' : '123 456 7890'}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    required
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant flex items-center gap-1 px-1 font-medium">
                  <HelpCircle size={12} className="text-primary-semibold" />
                  {selectedCountry.id === 'BD' 
                    ? (lang === 'bn' ? 'শুন্য বাদে ১০টি সংখ্যা দিন (যেমন ১৭১২৩৪৫৬৭৮)' : 'Provide 10 digits without leading zero')
                    : (lang === 'bn' ? 'সরাসরি নম্বরটি প্রবেশ করান' : 'Directly enter local phone digits')}
                </p>
              </div>

              <button
                id="phone-submit-btn"
                disabled={phoneNumber.length < 6 || sendingCode}
                className="w-full h-12 mt-4 bg-primary text-white rounded-full font-bold text-xs shadow-md hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
              >
                {sendingCode ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>{lang === 'bn' ? 'চলুন শুরু করি' : 'Continue'}</span>
                    <Lock size={14} />
                  </>
                )}
              </button>
            </form>
          ) : (
            /* Part 2: Enter OTP Code */
            <form id="otp-form" onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="text-center mb-2">
                <h2 className="font-headline-md text-xl font-bold text-on-surface mb-1.5">
                  {lang === 'bn' ? 'ওটিপি কোড দিন' : 'Enter One-Time PIN'}
                </h2>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                  {lang === 'bn' ? (
                    <>আমরা <span className="font-mono font-bold text-on-surface">{selectedCountry.code} {phoneNumber}</span> নম্বরে একটি ৬-সংখ্যার কোড পাঠিয়েছি। ওটিপি দিন:</>
                  ) : (
                    <>We sent a 6-digit confirmation PIN to <span className="font-mono font-bold text-on-surface">{selectedCountry.code} {phoneNumber}</span>. Enter code:</>
                  )}
                </p>
              </div>

              {/* Input fields */}
              <div className="flex justify-between items-center gap-2 w-full max-w-[300px] mx-auto py-2">
                {otpValues.map((v, index) => (
                  <input
                    key={index}
                    ref={(el) => { inputRefs.current[index] = el; }}
                    className="w-10 h-12 text-center bg-white border border-outline-variant rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none font-mono text-base font-bold text-on-surface transition-all shadow-3xs hover:border-primary/50"
                    maxLength={1}
                    value={v}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    required
                  />
                ))}
              </div>

              {/* Automatic Demo Help Notice */}
              <div className="bg-primary/5 rounded-xl p-3 border border-primary/10 text-center">
                <p className="text-[10px] text-primary font-bold">
                  {lang === 'bn' 
                    ? 'ডেমো মোড: ওটিপি কোডটি স্বয়ংক্রিয়ভাবে প্রবেশ করানো হয়েছে (১২৩৪৫৬)' 
                    : 'Demo Mode: OTP code pre-entered automatically (123456)'}
                </p>
              </div>

              <div className="flex flex-col items-center gap-2">
                {!showResend ? (
                  <p className="text-xs text-on-surface-variant font-medium">
                    {lang === 'bn' ? 'পুনরায় কোড পাঠান' : 'Resend code in'} <span className="text-primary font-mono font-bold">{formattedTimer()}</span>
                  </p>
                ) : (
                  <button
                    id="otp-resend-btn"
                    className="text-primary hover:underline font-bold text-xs cursor-pointer duration-150 active:scale-95 bg-transparent border-none outline-none"
                    type="button"
                    onClick={handleResendCode}
                  >
                    {lang === 'bn' ? 'আবার কোড পাঠান' : 'Resend Code Now'}
                  </button>
                )}
                
                <button
                  type="button"
                  className="text-on-surface-variant hover:text-primary font-bold text-[10px] underline cursor-pointer bg-transparent border-none outline-none"
                  onClick={() => setIsOtpState(false)}
                >
                  {lang === 'bn' ? 'নাম্বার পরিবর্তন করুন' : 'Change Phone Number/Country'}
                </button>
              </div>

              <button
                id="otp-submit-btn"
                disabled={otpValues.some((v) => v === '')}
                className="w-full h-12 bg-primary text-white rounded-full font-bold text-xs shadow-md hover:brightness-105 active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
              >
                <span>{lang === 'bn' ? 'যাচাই নিশ্চিত করুন' : 'Verify & Setup Profile'}</span>
                <CheckCircle2 size={15} />
              </button>
            </form>
          )}
        </div>

        {/* Security badge footer */}
        <div className="bg-secondary/5 rounded-xl p-3.5 border border-secondary/10 flex items-center gap-3 shadow-3xs mt-6">
          <div className="bg-white p-2 rounded-lg text-secondary shadow-sm flex-shrink-0">
            <ShieldCheck size={18} />
          </div>
          <div>
            <p className="font-bold text-[10px] text-secondary mb-0.5">
              {lang === 'bn' ? '১০০% সুরক্ষিত ব্যাংকিং-গ্রেড সিকিউরিটি' : '100% Encrypted Payment Safety'}
            </p>
            <p className="text-[9px] text-on-surface-variant leading-tight">
              {lang === 'bn' 
                ? 'আপনার ব্যক্তিগত তথ্য ই-আম বাজারে সম্পূর্ণ নিরাপদ ও অপ্রকাশিত' 
                : 'Your profile and location details are private and secure with e-Mango.'}
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
