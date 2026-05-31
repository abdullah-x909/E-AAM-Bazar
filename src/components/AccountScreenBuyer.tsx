import React, { useState } from 'react';
import { ScreenId, OrderItem } from '../types';
import { User, MessageSquare, ShoppingCart, Home, Shield, Package, Heart, MapPin, CreditCard, Globe, Bell, HelpCircle, LogOut, ChevronRight, CheckCircle2, Truck, Clock } from 'lucide-react';

interface AccountScreenBuyerProps {
  onNavigate: (screen: ScreenId) => void;
  onLogout: () => void;
  cartCount: number;
  orders?: OrderItem[]; // Supports real active order lists
  lang: 'bn' | 'en';
}

export default function AccountScreenBuyer({ onNavigate, onLogout, cartCount, orders = [], lang }: AccountScreenBuyerProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'orders'>('profile');

  // Filter orders related to "তানভীর আহমেদ" or show all placed orders during sandbox testing
  const buyerOrders = orders;

  const getStatusText = (status: OrderItem['status']) => {
    switch (status) {
      case 'new': return lang === 'bn' ? 'নতুন বুকিং' : 'Requested Pre-order';
      case 'packing': return lang === 'bn' ? 'প্যাকেজিং হচ্ছে' : 'Packing in Progress';
      case 'shipped': return lang === 'bn' ? 'কুরিয়ারে পাঠানো হয়েছে' : 'Shipped/Dispatched';
      default: return lang === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing';
    }
  };

  const getStatusStyles = (status: OrderItem['status']) => {
    switch (status) {
      case 'new': return 'bg-primary/10 text-primary border-primary/20';
      case 'packing': return 'bg-warning/10 text-warning border-warning/20';
      case 'shipped': return 'bg-secondary/10 text-secondary border-secondary/20';
      default: return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <div id="screen-account_screen_buyer" className="screen-view min-h-screen bg-surface pb-32 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 sticky top-0 z-50 flex justify-between items-center px-margin-mobile w-full shadow-2xs">
        <h1 id="account-header-title" className="font-title-lg text-title-lg text-primary font-bold">
          {lang === 'bn' ? 'আমার অ্যাকাউন্ট' : 'My Account'}
        </h1>
        <button
          className="active:scale-95 duration-200 relative p-2 rounded-full hover:bg-surface-container-low cursor-pointer flex items-center justify-center text-primary"
          onClick={() => onNavigate('cart_screen_buyer')}
        >
          <ShoppingCart size={20} />
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 bg-error text-white font-bold rounded-full w-4 h-4 text-[9px] flex items-center justify-center border border-white">
              {cartCount}
            </span>
          )}
        </button>
      </header>

      <main className="px-margin-mobile pt-4 space-y-5 max-w-sm mx-auto">
        {/* Profile Card Section */}
        <section className="flex flex-col items-center bg-white p-5 rounded-2xl shadow-3xs border border-outline-variant/15 text-center relative overflow-hidden" id="account-profile-header">
          <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-r from-primary/10 to-secondary/10 pointer-events-none"></div>
          
          <div className="relative mb-3.5 mt-4 z-10">
            <img
              className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-md"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLB5tfqplPSpSlbASW_nEg1cHqNteneQ3LhpP2m16S-LdIr2XN_wPo6rUx9dOmC-QlXTCepkLYZvK0MLNTwLuvip9fw-Lg29y8luDihPKGfcd9I8rnbhCPhQ4xaTmSq9swfS10TMtPr0u8NU_8U2InVmrV7UUwYNJmLtfaqxm1yLjxwgje0BqbL40-vkL5EkKfxGYjx5l6R2zQw29GFfFFvWoOy8Zu36z_PnNMDyoZzU4i9ITQ3uceLd5GF4d7lhgOgDmOGyEsA3w"
              alt="Tanveer Ahmed"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-0 right-0 bg-secondary text-white p-1 rounded-full border-2 border-white flex items-center justify-center shadow-xs">
              <CheckCircle2 size={12} fill="currentColor" className="text-white" />
            </div>
          </div>
          <h2 className="font-bold text-sm text-on-surface z-10">
            {lang === 'bn' ? 'তানভীর আহমেদ' : 'Tanveer Ahmed'}
          </h2>
          <p className="text-[10px] text-on-surface-variant font-bold z-10 uppercase tracking-wide">
            {lang === 'bn' ? 'ধানমন্ডি, ঢাকা' : 'Dhanmondi, Dhaka'}
          </p>
        </section>

        {/* Dynamic Navigation Tabs inside sandbox profile */}
        <div className="flex bg-white p-1 rounded-xl border border-surface-container-high/65 shadow-3xs">
          <button 
            className={`flex-1 py-2 text-center text-xs font-bold rounded-lg cursor-pointer transition-all ${activeTab === 'profile' ? 'bg-primary text-white' : 'text-on-surface-variant'}`}
            onClick={() => setActiveTab('profile')}
          >
            {lang === 'bn' ? 'প্রোফাইল মেনু' : 'Profile Settings'}
          </button>
          <button 
            className={`flex-1 py-2 text-center text-xs font-bold rounded-lg cursor-pointer transition-all relative ${activeTab === 'orders' ? 'bg-primary text-white' : 'text-on-surface-variant'}`}
            onClick={() => setActiveTab('orders')}
          >
            {lang === 'bn' ? `আমার অর্ডার (${buyerOrders.length})` : `My Orders (${buyerOrders.length})`}
            {buyerOrders.some(o => o.status === 'new' || o.status === 'packing') && (
              <span className="absolute top-1.5 right-6 w-2 h-2 bg-error rounded-full ring-2 ring-white"></span>
            )}
          </button>
        </div>

        {activeTab === 'orders' ? (
          /* High fidelity transaction order lists tracking */
          <section className="space-y-3 animate-fade-in" id="account-active-orders">
            <h3 className="font-bold text-xs text-on-surface px-1">
              {lang === 'bn' ? 'অর্ডারের রিয়েলটাইম অবস্থা' : 'Live Shipment Trackings'}
            </h3>
            
            {buyerOrders.length === 0 ? (
              <div className="bg-white p-6 rounded-2xl text-center border text-on-surface-variant shadow-3xs">
                <Package size={32} className="mx-auto text-outline mb-2.5" />
                <p className="text-xs font-bold">{lang === 'bn' ? 'সক্রিয় কোনো অর্ডার নেই' : 'No Active Booking lot'}</p>
                <p className="text-[10px] mt-1">
                  {lang === 'bn' ? 'বাগান থেকে আম বুকিং করলে এখানে ট্র্যাকিং দেখতে পাবেন।' : 'Pre-order from primary farmers to view status timelines here.'}
                </p>
              </div>
            ) : (
              buyerOrders.map((itm) => (
                <div key={itm.id} className="bg-white rounded-2xl p-4 shadow-3xs border border-outline-variant/20 space-y-3">
                  <div className="flex justify-between items-center border-b border-surface-container-high pb-2">
                    <span className="font-extrabold text-[11px] text-primary">{itm.id}</span>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${getStatusStyles(itm.status)}`}>
                      {getStatusText(itm.status)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                      <Package size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-xs text-on-surface">{itm.productName}</p>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                        {lang === 'bn' ? `পরিমাণ: ${itm.quantity}` : `Quantity: ${itm.quantity}`}
                      </p>
                    </div>
                  </div>

                  {/* Shipment Tracking details */}
                  {itm.status === 'shipped' ? (
                    <div className="bg-secondary/5 border border-secondary/15 rounded-xl p-3 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-secondary">
                        <Truck size={14} />
                        <span className="text-[10px] font-extrabold text-secondary">
                          {lang === 'bn' ? 'কুরিয়ার ট্র্যাকিং ও চালান আইডি' : 'Express Agent Tracking Waybill'}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-on-surface bg-white w-fit px-2 py-0.5 rounded-md border border-secondary/20">{itm.trackingNumber}</p>
                      <p className="text-[9px] text-on-surface-variant italic">
                        {lang === 'bn' ? `কুরিয়ার সেবাদাতা: ${itm.courierName}` : `Courier agency: ${itm.courierName}`}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-primary/5 rounded-xl p-3 flex gap-2 items-center">
                      <Clock size={14} className="text-primary" />
                      <p className="text-[10px] text-primary-semibold leading-relaxed font-bold">
                        {itm.status === 'new' 
                          ? (lang === 'bn' ? 'চাষী অর্ডারটি গ্রহণ করছে। খুব শিঘ্রই প্যাকেজিং শুরু হবে।' : 'The grower is accepting the fresh lot. Packaging starts shortly!') 
                          : (lang === 'bn' ? 'আপনার পছন্দের আম রাজশাহীর বাগানে প্যাকেজিং করা হচ্ছে।' : 'Your sweet mangoes are currently packed inside safety boxes in Rajshahi.')}
                      </p>
                    </div>
                  )}
                </div>
              ))
            )}
          </section>
        ) : (
          <>
            {/* Bento Grid layout */}
            <section id="account-bento-grid">
              <div className="grid grid-cols-2 gap-3">
                <button
                  className="bg-white p-4 rounded-xl border border-outline-variant/15 shadow-3xs flex flex-col items-center justify-center gap-1 hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                  onClick={() => setActiveTab('orders')}
                >
                  <Package className="text-primary w-6 h-6 mb-1" />
                  <span className="font-bold text-xs text-on-surface">
                    {lang === 'bn' ? 'আমার অর্ডার' : 'My Orders'}
                  </span>
                </button>
                <button
                  className="bg-white p-4 rounded-xl border border-outline-variant/15 shadow-3xs flex flex-col items-center justify-center gap-1 hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                  onClick={() => onNavigate('buyer_home_screen')}
                >
                  <Heart className="text-tertiary w-6 h-6 mb-1" />
                  <span className="font-bold text-xs text-on-surface">
                    {lang === 'bn' ? 'পছন্দসই আম' : 'Favorite Varieties'}
                  </span>
                </button>
                <button
                  className="bg-white p-4 rounded-xl border border-outline-variant/15 shadow-3xs flex flex-col items-center justify-center gap-1 hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                  onClick={() => alert(lang === 'bn' ? 'ডিফল্ট শিপিং: বাসা #১২, ধানমন্ডি, ঢাকা' : 'Default dispatch: House #12, Dhanmondi, Dhaka')}
                >
                  <MapPin className="text-secondary w-6 h-6 mb-1" />
                  <span className="font-bold text-xs text-on-surface">
                    {lang === 'bn' ? 'শিপিং ঠিকানা' : 'Shipping Locations'}
                  </span>
                </button>
                <button
                  className="bg-white p-4 rounded-xl border border-outline-variant/15 shadow-3xs flex flex-col items-center justify-center gap-1 hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
                  onClick={() => alert(lang === 'bn' ? 'বিকাশ ওয়ালেট ডিফল্ট সেট করা আছে' : 'bKash dynamic terminal selected')}
                >
                  <CreditCard className="text-primary w-6 h-6 mb-1" />
                  <span className="font-bold text-xs text-on-surface">
                    {lang === 'bn' ? 'পেমেন্ট মেথড' : 'Payment Wallets'}
                  </span>
                </button>
              </div>
            </section>

            {/* List options settings */}
            <section className="bg-white border border-outline-variant/20 rounded-2xl shadow-3xs overflow-hidden" id="account-settings">
              <div className="px-4 py-2 border-b border-outline-variant/30 bg-surface-container-low">
                <h3 className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">
                  {lang === 'bn' ? 'সেটিংস' : 'Dashboard Preferences'}
                </h3>
              </div>
              
              <div className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-container-low transition-colors text-left border-b border-outline-variant/20">
                <div className="flex items-center gap-2.5">
                  <Globe size={16} className="text-on-surface-variant" />
                  <span className="text-xs font-bold text-on-surface">{lang === 'bn' ? 'ভাষা (Language)' : 'Marketplace Language'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] font-extrabold text-[#74777F]">{lang === 'bn' ? 'বাংলা' : 'English'}</span>
                </div>
              </div>

              <button
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-container-low border-t border-surface-container-high transition-colors cursor-pointer text-left"
                onClick={() => alert(lang === 'bn' ? 'নোটিফিকেশন চালু আছে' : 'Orchard tracking SMS triggers are on')}
              >
                <div className="flex items-center gap-2.5">
                  <Bell size={16} className="text-on-surface-variant" />
                  <span className="text-xs font-bold text-on-surface">
                    {lang === 'bn' ? 'নোটিফিকেশন সেটিং' : 'Alert Trigger Settings'}
                  </span>
                </div>
                <ChevronRight size={14} className="text-on-surface-variant" />
              </button>

              <button
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-surface-container-low border-t border-surface-container-high transition-colors cursor-pointer text-left"
                onClick={() => alert(lang === 'bn' ? 'হটলাইন হেল্পডেস্ক নম্বর: ০৯৬১২৩৪৫৬৭৮' : 'Support Hotline: +8809612345678')}
              >
                <div className="flex items-center gap-2.5">
                  <HelpCircle size={16} className="text-on-surface-variant" />
                  <span className="text-xs font-bold text-on-surface">
                    {lang === 'bn' ? 'সহায়তা ও পরামর্শ' : 'Grower Support Helpline'}
                  </span>
                </div>
                <ChevronRight size={14} className="text-on-surface-variant" />
              </button>
            </section>

            {/* Logout */}
            <section className="flex justify-center pt-2" id="account-logout-wrapper">
              <button
                className="flex items-center gap-1.5 px-6 py-2.5 text-error font-bold text-xs hover:bg-error-container/10 border border-error/20 rounded-full transition-colors active:scale-95 cursor-pointer"
                onClick={onLogout}
              >
                <LogOut size={14} />
                <span>{lang === 'bn' ? 'লগআউট করুন' : 'Log Out Account'}</span>
              </button>
            </section>
          </>
        )}
      </main>

      {/* Shared bottom navigation bar */}
      <nav className="fixed bottom-3 left-4 right-4 z-50 flex justify-around items-center h-[62px] bg-[#0E1F12] border border-[#2E5E36]/30 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-3 max-w-sm mx-auto" id="account-bottom-nav">
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('buyer_home_screen')}
        >
          <div className="px-5 py-1.5 rounded-full bg-transparent text-slate-400 hover:text-white flex items-center justify-center">
            <Home size={18} />
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'হোম' : 'Home'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('messages_screen_buyer')}
        >
          <div className="px-5 py-1.5 rounded-full bg-transparent text-slate-400 hover:text-white flex items-center justify-center relative">
            <MessageSquare size={18} />
            <span className="absolute -top-1 right-2 bg-[#2196F3] text-white font-extrabold rounded-full w-4 h-4 text-[9px] flex items-center justify-center border border-[#0E1F12] shadow-xs">
              2
            </span>
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'মেসেজ' : 'Messages'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('cart_screen_buyer')}
        >
          <div className="px-5 py-1.5 rounded-full bg-transparent text-slate-400 hover:text-white flex items-center justify-center relative">
            <ShoppingCart size={18} />
            {cartCount > 0 && (
              <span className="absolute -top-1 right-2 bg-[#2196F3] text-white font-extrabold rounded-full w-4 h-4 text-[9px] flex items-center justify-center border border-[#0E1F12] shadow-xs">
                {cartCount}
              </span>
            )}
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'কার্ট' : 'Cart'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('account_screen_buyer')}
        >
          <div className="px-5 py-1.5 rounded-full bg-[#1b6d24]/40 text-[#A3E635] flex items-center justify-center shadow-inner">
            <User size={18} strokeWidth={2.5} />
          </div>
          <span className="text-[9px] font-extrabold text-[#A3E635]">{lang === 'bn' ? 'অ্যাকাউন্ট' : 'Account'}</span>
        </button>
      </nav>
    </div>
  );
}
