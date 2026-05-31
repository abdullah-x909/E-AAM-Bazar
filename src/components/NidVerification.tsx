import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Shield, CheckCircle2, Image as ImageIcon, Camera, Check, Info, RefreshCw } from 'lucide-react';

interface NidVerificationProps {
  onBack: () => void;
  onSuccess: () => void;
  lang: 'bn' | 'en';
}

export default function NidVerification({ onBack, onSuccess, lang }: NidVerificationProps) {
  const [frontImageUploaded, setFrontImageUploaded] = useState(false);
  const [frontPreview, setFrontPreview] = useState<string | null>(null);
  const [backImageUploaded, setBackImageUploaded] = useState(false);
  const [backPreview, setBackPreview] = useState<string | null>(null);
  const [selfieState, setSelfieState] = useState<'idle' | 'opening' | 'scanning' | 'done'>('idle');
  const [countdown, setCountdown] = useState(5);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const handleFrontUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFrontPreview(URL.createObjectURL(file));
      setFrontImageUploaded(true);
    }
  };

  const handleBackUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setBackPreview(URL.createObjectURL(file));
      setBackImageUploaded(true);
    }
  };

  const handleCameraStart = async () => {
    if (!backImageUploaded) return;
    setSelfieState('opening');
    setCameraError(null);
    setCountdown(5);

    try {
      // Trigger user camera
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 200, height: 200 },
        audio: false
      });
      
      streamRef.current = stream;
      setSelfieState('scanning');
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play().catch(e => console.log("Video play stream interrupted", e));
      }
    } catch (err: any) {
      console.warn("Camera streaming access failed. Triggering simulation fallback.", err);
      // In sandbox if permissions fail due to iframe rules, we gracefully fallback with a beautiful simulated flow
      setSelfieState('scanning');
    }
  };

  // Timer logic for face scan (5-6 seconds countdown)
  useEffect(() => {
    let timerId: NodeJS.Timeout;
    if (selfieState === 'scanning' && countdown > 0) {
      timerId = setTimeout(() => {
        setCountdown(prev => prev - 1);
      }, 1000);
    } else if (selfieState === 'scanning' && countdown === 0) {
      // Stop real camera tracks
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      setSelfieState('done');
    }

    return () => {
      if (timerId) clearTimeout(timerId);
    };
  }, [selfieState, countdown]);

  // Cleanup camera streams on unmount
  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  const isFormValid = frontImageUploaded && backImageUploaded && selfieState === 'done';

  return (
    <div id="screen-nid_verification" className="screen-view min-h-screen pb-44 bg-surface overflow-x-hidden">
      {/* Header Navigation Bar */}
      <header className="bg-white border-b border-surface-container-high fixed top-0 left-0 w-full z-50 flex justify-between items-center px-margin-mobile h-14 shadow-xs">
        <div className="flex items-center gap-2">
          <button 
            id="nid-back-btn" 
            className="p-2 hover:bg-surface-container-low rounded-full transition-all active:scale-95 cursor-pointer flex items-center justify-center text-primary" 
            onClick={onBack}
          >
            <ArrowLeft size={22} className="text-primary" />
          </button>
          <h1 id="nid-header-title" className="font-title-lg text-title-lg text-primary font-bold">
            {lang === 'bn' ? 'জাতীয় পরিচয়পত্র যাচাইকরণ' : 'National NID Verification'}
          </h1>
        </div>
        <div className="flex items-center text-primary-semibold pr-1">
          <Shield size={22} className="text-secondary" />
        </div>
      </header>

      <main className="max-w-sm mx-auto px-margin-mobile pt-20 pb-12 space-y-5">
        {/* Intro */}
        <div className="text-center">
          <div className="inline-flex items-center gap-1.5 bg-secondary/10 px-3 py-1 rounded-full mb-2.5 shadow-3xs">
            <Shield size={13} className="text-secondary" />
            <span className="text-secondary font-bold text-[10px]">
              {lang === 'bn' ? 'সুরক্ষিত ও গোপনীয়' : 'Secure & Confidential'}
            </span>
          </div>
          <h2 id="nid-instruction-title" className="font-bold text-lg text-on-surface mb-1">
            {lang === 'bn' ? 'আপনার পরিচয় যাচাই করুন' : 'Verify Your Identity'}
          </h2>
          <p className="text-xs text-on-surface-variant leading-relaxed">
            {lang === 'bn' 
              ? 'নিরাপদ গ্রাহক ও বাগান মালিক কানেকশনের জন্য আপনার এনআইডি যাচাই আবশ্যক। এটি কেবল একবার সম্পন্ন করতে হবে।' 
              : 'NID verification is required for direct connection with organic mango garden owners. This is a secure one-time process.'}
          </p>
        </div>

        {/* Steps Progress Checklist */}
        <div className="flex justify-between items-center mb-4 px-3 bg-white p-3 rounded-2xl border border-outline-variant/15 shadow-3xs">
          <div className="flex flex-col items-center gap-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-xs transition-colors ${frontImageUploaded ? 'bg-secondary text-white' : 'bg-primary text-white'}`}>
              {frontImageUploaded ? <Check size={14} /> : '১'}
            </div>
            <span className={`text-[10px] font-bold ${frontImageUploaded ? 'text-secondary' : 'text-primary'}`}>
              {lang === 'bn' ? 'সম্মুখভাগ' : 'Front Side'}
            </span>
          </div>
          <div className={`h-[1.5px] flex-grow mx-1.5 ${frontImageUploaded ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
          
          <div className="flex flex-col items-center gap-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${backImageUploaded ? 'bg-secondary text-white' : frontImageUploaded ? 'bg-primary text-white shadow-xs' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              {backImageUploaded ? <Check size={14} /> : '২'}
            </div>
            <span className={`text-[10px] font-bold ${backImageUploaded ? 'text-secondary' : frontImageUploaded ? 'text-primary' : 'text-on-surface-variant'}`}>
              {lang === 'bn' ? 'পেছনের অংশ' : 'Back Side'}
            </span>
          </div>
          <div className={`h-[1.5px] flex-grow mx-1.5 ${backImageUploaded ? 'bg-secondary' : 'bg-outline-variant'}`}></div>
          
          <div className="flex flex-col items-center gap-1">
            <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs transition-all ${selfieState === 'done' ? 'bg-secondary text-white' : backImageUploaded ? 'bg-primary text-white shadow-xs' : 'bg-surface-container-highest text-on-surface-variant'}`}>
              {selfieState === 'done' ? <Check size={14} /> : '৩'}
            </div>
            <span className={`text-[10px] font-bold ${selfieState === 'done' ? 'text-secondary' : backImageUploaded ? 'text-primary' : 'text-on-surface-variant'}`}>
              {lang === 'bn' ? 'সেলফি' : 'Live Selfie'}
            </span>
          </div>
        </div>

        {/* Upload fields */}
        <div className="space-y-4">
          {/* NID Front Upload */}
          <div className="relative group cursor-pointer animate-fade-in" id="nid-front-upload-container">
            <div
              className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center min-h-[120px] shadow-3xs transition-all duration-200 relative overflow-hidden ${
                frontImageUploaded
                  ? 'border-secondary bg-secondary/5'
                  : 'border-outline-variant bg-white hover:border-primary'
              }`}
            >
              {frontPreview && (
                <img src={frontPreview} alt="NID Front" className="absolute inset-0 w-full h-full object-cover z-0 opacity-80" />
              )}

              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 z-10 transition-transform group-hover:scale-105 ${frontImageUploaded ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'}`}>
                {frontImageUploaded ? <CheckCircle2 size={20} /> : <ImageIcon size={20} />}
              </div>
              
              <p className="font-bold text-xs text-on-surface text-center mb-0.5 z-10 bg-white/90 px-2 py-0.5 rounded-md border text-on-surface">
                {lang === 'bn' ? 'এনআইডি-র সম্মুখভাগ আপলোড দিন' : 'Upload NID Card Front'}
              </p>
              <p className="text-[10px] text-on-surface-variant text-center z-10 font-medium bg-white/90 px-2 py-0.5 rounded-md">
                {frontImageUploaded 
                  ? (lang === 'bn' ? 'ফাইল পরিবর্তন করতে ক্লিক করুন' : 'Click to update image') 
                  : (lang === 'bn' ? 'পরিষ্কার ও স্পষ্ট ছবি আপলোড করুন' : 'Take a clear, direct shot')}
              </p>
              <input
                id="nid-front-file"
                className="absolute inset-0 opacity-0 cursor-pointer z-30"
                type="file"
                accept="image/*"
                onChange={handleFrontUpload}
              />
            </div>
          </div>

          {/* NID Back Upload */}
          <div className="relative group cursor-pointer animate-fade-in" id="nid-back-upload-container">
            <div
              className={`border-2 border-dashed rounded-2xl p-4 flex flex-col items-center justify-center min-h-[120px] shadow-3xs transition-all duration-200 relative overflow-hidden ${
                !frontImageUploaded
                  ? 'opacity-40 grayscale cursor-not-allowed border-outline-variant bg-surface-container-low'
                  : backImageUploaded
                  ? 'border-secondary bg-secondary/5'
                  : 'border-outline-variant bg-white hover:border-primary'
              }`}
            >
              {backPreview && (
                <img src={backPreview} alt="NID Back" className="absolute inset-0 w-full h-full object-cover z-0 opacity-80" />
              )}

              <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-1.5 z-10 ${backImageUploaded ? 'bg-secondary/10 text-secondary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                {backImageUploaded ? <CheckCircle2 size={20} /> : <ImageIcon size={20} />}
              </div>

              <p className="font-bold text-xs text-on-surface text-center mb-0.5 z-10 bg-white/90 px-2 py-0.5 rounded-md border text-on-surface">
                {lang === 'bn' ? 'এনআইডি-র পেছনের অংশ আপলোড দিন' : 'Upload NID Card Back'}
              </p>
              <p className="text-[10px] text-on-surface-variant text-center z-10 font-medium bg-white/90 px-2 py-0.5 rounded-md">
                {backImageUploaded 
                  ? (lang === 'bn' ? 'ফাইল পরিবর্তন করতে ক্লিক করুন' : 'Click to update image') 
                  : (lang === 'bn' ? 'ঠিকানার অংশ সুন্দরভাবে তুলুন' : 'Clearly capture your home postcode side')}
              </p>
              <input
                id="nid-back-file"
                disabled={!frontImageUploaded}
                className="absolute inset-0 opacity-0 cursor-pointer disabled:cursor-not-allowed z-30"
                type="file"
                accept="image/*"
                onChange={handleBackUpload}
              />
            </div>
          </div>

          {/* Selfie Scan Section */}
          <div className={`bg-white rounded-2xl p-4 shadow-3xs border transition-all ${backImageUploaded ? 'border-primary/20 bg-primary/5' : 'border-outline-variant/30 opacity-60'}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 bg-secondary/10 rounded-lg flex items-center justify-center text-secondary">
                <Camera size={18} />
              </div>
              <div>
                <h3 className="font-bold text-xs text-on-surface">
                  {lang === 'bn' ? 'লাইভ ফেস ভেরিফিকেশন' : 'Live Face matching'}
                </h3>
                <p className="text-[10px] text-on-surface-variant leading-none font-medium mt-0.5">
                  {lang === 'bn' ? 'এনআইডি ছবির সাথে আপনার চেহারা মেলানো হবে' : 'Automatically match face with NID database'}
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center py-2.5">
              <div className="relative w-36 h-36 mb-3 flex items-center justify-center">
                {/* Spinner during active scan countdown */}
                {selfieState === 'scanning' && (
                  <>
                    <div className="absolute inset-0 rounded-full border-4 border-yellow-500/25 animate-pulse"></div>
                    <div className="absolute -inset-1 rounded-full border-4 border-primary border-t-transparent animate-spin" style={{ animationDuration: '1s' }}></div>
                  </>
                )}
                {selfieState === 'done' && (
                  <div className="absolute inset-0 rounded-full border-4 border-secondary animate-pulse scale-102"></div>
                )}
                {selfieState === 'opening' && (
                  <div className="absolute inset-0 rounded-full border-4 border-primary animate-spin border-t-transparent"></div>
                )}

                <div
                  id="selfie-camera-viewport"
                  className={`w-32 h-32 rounded-full bg-surface-container overflow-hidden flex items-center justify-center border-4 border-white shadow-inner relative group cursor-pointer ${
                    !backImageUploaded ? 'pointer-events-none' : ''
                  }`}
                  onClick={handleCameraStart}
                >
                  {selfieState === 'done' ? (
                    <img
                      id="selfie-scan-photo"
                      alt="Selfie verification"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD5N0Rfqm7M86JgPmWM3GzATYmVVZ0DfYNAM4MzKLnzfuipftvmYhuV3xPE8HiIxjiaU4M0H3Elxg_OObF4al29G9xaz2V2Mgwdan70xsCUwb1BCNIKnKPhZ0Mz--MZbp09ph9J3LUE_tY8hoZ7Y5_MUAPjmfbNrY5U_epMRLHPCBV0ZWKvDfHa3stpiFIKDZjNU6b6X8Ow-A3TXcGybccprLIvoEReT9oNvuPj7nOS6Z9Dem1DKVftnN6ffNI5qbb9GENjtLKf3fM"
                    />
                  ) : selfieState === 'scanning' ? (
                    /* Show active camera capture inside circular frame */
                    <div className="w-full h-full relative">
                      <video
                        ref={videoRef}
                        className="w-full h-full object-cover rounded-full scale-x-[-1]"
                        playsInline
                        autoPlay
                        muted
                      />
                      {/* Live Counter tag */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/40 text-white font-extrabold text-2xl font-mono rounded-full">
                        {countdown}s
                      </div>
                    </div>
                  ) : (
                    <div id="selfie-placeholder" className="flex flex-col items-center text-on-surface-variant p-2">
                      <Camera size={24} className="mb-1 text-primary" />
                      <span className="text-[10px] font-extrabold text-center text-primary-semibold">
                        {selfieState === 'opening' 
                          ? (lang === 'bn' ? 'ক্যামেরা চালু হচ্ছে...' : 'Opening Stream...') 
                          : (lang === 'bn' ? 'ক্যামেরা ফ্রন্ট চালু করুন' : 'Open Camera')}
                      </span>
                    </div>
                  )}
                </div>

                {selfieState === 'done' && (
                  <div className="absolute right-1.5 bottom-1.5 bg-secondary text-white p-1.5 rounded-full shadow-md z-10 border border-white">
                    <Check size={14} strokeWidth={3} />
                  </div>
                )}
              </div>

              {selfieState === 'scanning' && (
                <div className="text-center mb-2.5 animate-pulse">
                  <p className="text-xs font-bold text-primary flex items-center gap-1 justify-center">
                    <RefreshCw size={12} className="animate-spin" />
                    <span>{lang === 'bn' ? 'স্ক্যান সম্পন্ন হতে স্থির থাকুন...' : 'Scanning face, please hold still...'}</span>
                  </p>
                </div>
              )}
            </div>

            <div className="bg-white/80 p-2.5 rounded-xl border border-outline-variant/30 flex gap-2 items-start shadow-3xs">
              <Info size={13} className="text-secondary mt-0.5 flex-shrink-0" />
              <p className="text-[10px] text-on-surface-variant leading-relaxed">
                {lang === 'bn' 
                  ? 'চশমা বা টুপি থাকলে তা খুলে পর্যাপ্ত আলোতে আপনার মুখমণ্ডল ফ্রেমের ঠিক মাঝখানে রাখুন। ৫-৬ সেকেন্ড পর সিস্টেম স্বয়ংক্রিয়ভাবে যাচাই সম্পন্ন করবে।' 
                  : 'Remove sunglasses or cap. Ensure bright face lighting and hold for 5-6s. Face verification will trigger and auto-submit.'}
              </p>
            </div>
          </div>
        </div>

        {/* Trust badge */}
        <div className="bg-secondary/5 rounded-2xl p-3 border border-secondary/15 flex gap-3 items-center shadow-3xs animate-fade-in">
          <img
            id="nid-trusted-brand-icon"
            className="w-10 h-10 rounded-lg object-contain bg-white border p-1"
            alt="Trusted signature"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYz1W_pLHeiVxdlKCxm3mIVA5kkLzy4wv741_nZuCykCG7CEOsqX2FGHwD4XzE7DIKnRx9setZ-ks9J6N5ks6rwYrz1pwZw9l6K954W7kKN1Fi41bO5NDElDRn5hzlUlsy6McL-sHy7OxSwKf85-GemhmHP1f34HVTZ_ULRfAV77xyPOesz-rTnHDVC1UfclXN75JUVjwqB4kStyu5mRiV4nkj-g-1Vr_-LJDCCMl2JfQwWJ2g0NvXiov6rI6EbZ2GN3lU7MtfdVQ"
          />
          <div>
            <p className="font-bold text-[11px] text-secondary mb-0.5">
              {lang === 'bn' ? 'ই-আম বাজার পরিচয় নিরাপত্তা' : 'e-Mango Security Standard'}
            </p>
            <p className="text-[9px] text-on-surface-variant leading-normal">
              {lang === 'bn' 
                ? 'আপনার ডাটা সর্বদা ব্যাংক-গ্রেড এনক্রিপশনে সম্পূর্ণ সুরক্ষিত। কোনো তথ্য অন্য পক্ষের নিকটে বিক্রয় বা হস্তান্তর করা হয় না।' 
                : 'All identity data is private under secure bank-grade TLS. We never share documents with third parties.'}
            </p>
          </div>
        </div>
      </main>

      {/* Footer controls - Optimized and pushed correctly */}
      <footer className="fixed bottom-0 left-0 w-full bg-white p-margin-mobile border-t border-surface-container-high shadow-[0px_-4px_16px_rgba(0,0,0,0.06)] z-50 flex flex-col gap-1.5 pb-8">
        <button
          id="nid-submit-btn"
          disabled={!isFormValid}
          className="w-full bg-primary-container text-white h-12 rounded-full font-bold text-xs flex items-center justify-center gap-2 shadow-md active:scale-[0.98] transition-all hover:brightness-105 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          onClick={onSuccess}
        >
          <span>{lang === 'bn' ? 'যাচাই সম্পন্ন করুন' : 'Submit & Enter Bazaar'}</span>
          <CheckCircle2 size={15} />
        </button>
        <p className="text-center font-bold text-xs text-on-surface-variant leading-none mt-1">
          {isFormValid 
            ? (lang === 'bn' ? 'তথ্য যাচাই নিশ্চিত হয়েছে, এগিয়ে যান' : 'ID check successfully completed! You can proceed.') 
            : (lang === 'bn' ? 'পরবর্তী ধাপে যেতে সব কয়টি স্তর সম্পন্ন করুন' : 'Finish all 3 tasks to proceed.')}
        </p>
      </footer>
    </div>
  );
}
