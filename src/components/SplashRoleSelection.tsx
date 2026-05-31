import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Sprout, MessageCircle, ArrowRight } from 'lucide-react';

interface SplashRoleSelectionProps {
  onSelectRole: (role: 'buyer' | 'seller') => void;
  lang: 'bn' | 'en';
  setLang: (lang: 'bn' | 'en') => void;
}

export default function SplashRoleSelection({ onSelectRole, lang, setLang }: SplashRoleSelectionProps) {
  const [isRoleActive, setIsRoleActive] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsRoleActive(true);
    }, 2200); // 2.2 seconds splash time for snappy response
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="screen-splash_role_selection" className="screen-view min-h-screen flex flex-col justify-between bg-gradient-to-b from-surface via-surface-container-lowest to-surface overflow-hidden relative">
      {/* Background Decorative Blur Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 z-0">
        <div className="absolute -top-32 -left-32 w-72 h-72 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-48 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <main className="relative z-10 flex-grow flex flex-col items-center justify-center px-margin-mobile">
        {/* Splash Branding Logo Section */}
        <motion.section
          id="splash-screen"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ 
            opacity: 1, 
            scale: 1,
            y: 0
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={`flex flex-col items-center text-center w-full max-w-sm transition-all duration-500 ${isRoleActive ? 'mb-2 mt-4' : 'mb-6'}`}
        >
          <div className={`relative transition-all duration-500 ${isRoleActive ? 'mb-2 scale-90' : 'mb-6'}`}>
            {/* Pulsing ring around logo */}
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping scale-110 opacity-75"></div>
            <img
              id="splash-mango-logo"
              alt="ই-আম বাজার লোগো"
              className={`object-contain drop-shadow-2xl relative z-10 transition-all duration-500 ${
                isRoleActive 
                  ? 'w-16 h-16 sm:w-20 sm:h-20' 
                  : 'w-24 h-24 sm:w-32 sm:h-32 md:w-36 md:h-36'
              }`}
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD_a101LvnOoRkoMS3B_UTn81xSkSZyRVb28QUt28M_JdUPHQsI2l7Yrg4awiv5OYm5vE1JGXZnLYREUfwRGX4JKSAnO9Gn9PUeg7DYX_QEIpN1z5TmU7OL6cRsTVW3aw4XNzH30h5PxI3xMTxThD6_Ox8rP5NGbTVKBDCWeN-j6aO0EvjCZ0b6gTi6pHkNakJeLKn5oyqK56LQsjv0XeaKPWk7utELcXLMzBnKQu0bfkbWp3_BpThvTW5jFSuMRFwWfAvh9kDlzNk"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 id="splash-app-title" className={`text-primary font-bold tracking-tight transition-all duration-500 ${isRoleActive ? 'text-2xl mb-0.5' : 'text-4xl mb-2'}`}>
            {lang === 'bn' ? 'ই-আম বাজার' : 'e-Mango Bazaar'}
          </h1>
          <p id="splash-app-subtitle" className={`text-on-surface-variant font-medium transition-all duration-500 ${isRoleActive ? 'text-xs' : 'text-body-lg text-body-lg'}`}>
            {lang === 'bn' ? 'সরাসরি কৃষকের বাগান থেকে খাঁটি আম' : "Pure Mangoes Directly from Farmers' Orchards"}
          </p>

          {/* Loading Bounce indicators */}
          {!isRoleActive && (
            <div id="splash-loader" className="mt-8 flex items-center justify-center space-x-2.5">
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }}></span>
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.15s' }}></span>
              <span className="w-2.5 h-2.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></span>
            </div>
          )}
        </motion.section>

        {/* Role Selection Container */}
        {isRoleActive && (
          <motion.div
            id="role-selection"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
            className="w-full max-w-sm mt-4 bg-white/70 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl"
          >

            <div className="text-center mb-4">
              <h2 className="font-headline-md text-lg font-bold text-on-surface mb-0.5">
                {lang === 'bn' ? 'আপনার ভূমিকা নির্বাচন করুন' : 'Select Your Role'}
              </h2>
              <p className="font-body-md text-xs text-on-surface-variant leading-relaxed">
                {lang === 'bn' ? 'পণ্য কেনাবেচা শুরু করতে আপনার সঠিক ভূমিকাটি বেছে নিন' : 'Choose your correct role to start buying and selling'}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {/* Buyer Selection Card */}
              <button
                id="role-buyer-btn"
                className="group relative w-full bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container-high hover:border-primary-container active:scale-[0.98] transition-all duration-300 text-left flex items-center gap-3 overflow-hidden shadow-xs cursor-pointer focus:ring-2 focus:ring-primary/20 outline-none"
                onClick={() => onSelectRole('buyer')}
              >
                <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors duration-300 flex-shrink-0">
                  <ShoppingBag size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface text-sm group-hover:text-primary transition-colors">
                    {lang === 'bn' ? 'আমি ক্রেতা' : 'I am a Buyer'}
                  </h3>
                  <p className="font-body-md text-[11px] text-on-surface-variant">
                    {lang === 'bn' ? 'তাজা মিষ্টি আম কিনতে চাই' : 'I want to buy fresh sweet mangoes'}
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={18} className="text-primary" />
                </div>
              </button>

              {/* Farmer/Merchant Selection Card */}
              <button
                id="role-seller-btn"
                className="group relative w-full bg-surface-container-lowest p-3.5 rounded-xl border border-surface-container-high hover:border-secondary-container active:scale-[0.98] transition-all duration-300 text-left flex items-center gap-3 overflow-hidden shadow-xs cursor-pointer focus:ring-2 focus:ring-secondary/20 outline-none"
                onClick={() => onSelectRole('seller')}
              >
                <div className="w-11 h-11 rounded-full bg-secondary/15 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-on-secondary transition-colors duration-300 flex-shrink-0">
                  <Sprout size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-on-surface text-sm group-hover:text-secondary transition-colors">
                    {lang === 'bn' ? 'আমি কৃষক/বিক্রেতা' : 'I am a Farmer/Seller'}
                  </h3>
                  <p className="font-body-md text-[11px] text-on-surface-variant">
                    {lang === 'bn' ? 'আমার বাগানের আম বিক্রি করতে চাই' : 'I want to sell mangoes from my orchard'}
                  </p>
                </div>
                <div className="ml-auto opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                  <ArrowRight size={18} className="text-secondary" />
                </div>
              </button>
            </div>
            
            {/* Language toggle row */}
            <div className="flex justify-end mt-3 border-b border-surface-container-high pb-2 mb-2">
              <button
                type="button"
                onClick={() => setLang(lang === 'bn' ? 'en' : 'bn')}
                className="px-2.5 py-1 text-[10px] font-bold rounded-full border border-primary/25 bg-primary/5 text-primary hover:bg-primary/10 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
              >
                <span> {lang === 'bn' ? 'English' : 'বাংলা'}</span>
              </button>
            </div>

            {/* Support / Quick Info Section */}
            <div className="mt-2 pt-1 text-center space-y-1.5">
              <p className="font-label-sm text-[10px] font-bold text-on-surface-variant flex items-center justify-center gap-1">
                <MessageCircle size={12} className="text-primary" />
                <span>
                  {lang === 'bn' ? 'গ্রাহক সেবা ও যেকোনো অনুসন্ধানে' : 'Customer Support & Inquiries'}
                </span>
              </p>
              <div className="bg-surface-container-low p-2 rounded-xl border border-surface-container-high text-[10px] text-on-surface-variant font-medium leading-relaxed">
                {lang === 'bn' 
                  ? 'যোগাযোগ করুন: ' 
                  : 'Get help : '}
                <span className="text-primary font-bold whitespace-nowrap font-sans">+৮৮০ ০৯৬১২৩৪৫৬৭৮</span>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
}
