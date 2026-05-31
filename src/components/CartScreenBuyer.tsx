import React, { useState, useEffect } from 'react';
import { CartItem, ScreenId } from '../types';
import { ArrowLeft, Trash2, Plus, Minus, MapPin, CreditCard, ShoppingBag, BadgePercent, Check } from 'lucide-react';

interface CartScreenBuyerProps {
  cart: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onNavigate: (screen: ScreenId) => void;
  onCheckout?: (cart: CartItem[]) => void; // Support programmatic order generation
  lang: 'bn' | 'en';
}

export default function CartScreenBuyer({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigate,
  onCheckout,
  lang,
}: CartScreenBuyerProps) {
  const subTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = cart.length > 0 ? 50 : 0;
  const discount = cart.length > 0 ? 20 : 0;
  const grandTotal = Math.max(0, subTotal + deliveryFee - discount);

  // Functional Address State
  const [addressLine1, setAddressLine1] = useState('');
  const [addressLine2, setAddressLine2] = useState('');
  const [isEditingAddress, setIsEditingAddress] = useState(false);

  // Temp editing buffers
  const [tempLine1, setTempLine1] = useState('');
  const [tempLine2, setTempLine2] = useState('');

  // Sync initial addresses according to chosen language
  useEffect(() => {
    if (lang === 'bn') {
      setAddressLine1('বাসা #১২, রোড #০৫');
      setAddressLine2('ধানমন্ডি, ঢাকা ১২০৯');
    } else {
      setAddressLine1('House #12, Road #05');
      setAddressLine2('Dhanmondi, Dhaka 1209');
    }
  }, [lang]);

  const handleEditAddressClick = () => {
    setTempLine1(addressLine1);
    setTempLine2(addressLine2);
    setIsEditingAddress(true);
  };

  const handleSaveAddress = () => {
    if (!tempLine1.trim() || !tempLine2.trim()) {
      alert(lang === 'bn' ? 'অনুগ্রহ করে ঠিকানা খালি রাখবেন না' : 'Please do not leave your address empty');
      return;
    }
    setAddressLine1(tempLine1);
    setAddressLine2(tempLine2);
    setIsEditingAddress(false);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert(lang === 'bn' ? 'আপনার কার্ট খালি আছে। অনুগ্রহ করে আম যুক্ত করুন।' : 'Your booking cart is empty. Please add mangoes.');
      return;
    }
    
    if (onCheckout) {
      onCheckout(cart);
    } else {
      alert(lang === 'bn' 
        ? 'অর্ডার সফলভাবে সম্পন্ন হয়েছে! আপনার পণ্য কুরিয়ারে পাঠানোর পর ট্র্যাকিং নম্বর জানিয়ে দেওয়া হবে।' 
        : 'Order successfully placed! You will be notified with a tracking code as soon as dispatch begins from Rajshahi orchards.');
      onClearCart();
      onNavigate('buyer_home_screen');
    }
  };

  return (
    <div id="screen-cart_screen_buyer" className="screen-view min-h-screen bg-surface pb-40 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 sticky top-0 z-50 flex justify-between items-center px-margin-mobile w-full shadow-2xs">
        <div className="flex items-center gap-2">
          <button
            id="cart-back-btn"
            className="active:scale-95 duration-200 p-2 -ml-2 rounded-full hover:bg-surface-container-low cursor-pointer flex items-center justify-center text-primary"
            onClick={() => onNavigate('buyer_home_screen')}
          >
            <ArrowLeft size={22} />
          </button>
          <h1 id="cart-header-title" className="font-title-lg text-title-lg text-primary font-bold">
            {lang === 'bn' ? 'আমার বুকিং কার্ট' : 'My Pre-order Cart'}
          </h1>
        </div>
        <button id="cart-more-btn" className="active:scale-95 duration-200 p-2 rounded-full hover:bg-surface-container-low cursor-pointer text-primary">
          <ShoppingBag size={20} />
        </button>
      </header>

      <main className="max-w-md mx-auto px-margin-mobile pt-4 pb-12">
        {/* Cart Items Wrapper */}
        <section className="space-y-4 mb-6" id="cart-items-wrapper">
          {cart.length === 0 ? (
            <div className="bg-white p-8 rounded-2xl text-center border border-outline-variant/30 shadow-2xs flex flex-col items-center">
              <ShoppingBag size={44} className="text-outline mb-3.5" />
              <p className="font-bold text-sm text-on-surface mb-1">
                {lang === 'bn' ? 'আপনার কার্ট খালি আছে' : 'Your cart is empty'}
              </p>
              <p className="text-xs text-on-surface-variant max-w-[200px] mb-4 leading-normal font-medium">
                {lang === 'bn' 
                  ? 'বাগান থেকে তাজা মিষ্টি আম বুকিং করতে আমাদের হোমপেজ কালেকশনে চলুন।' 
                  : 'Pre-order fresh sweet mangoes direct from certified farmer orchards.'}
              </p>
              <button
                className="bg-primary text-white px-5 py-2 rounded-full font-bold text-xs cursor-pointer hover:brightness-105 active:scale-95 transition-all shadow-xs"
                onClick={() => onNavigate('buyer_home_screen')}
              >
                {lang === 'bn' ? 'আম দেখতে যান' : 'Explore Mangoes'}
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const nameDisplay = lang === 'en' && item.product.nameEn ? item.product.nameEn : item.product.name;
              const unitDisplay = lang === 'en' && item.product.unitEn ? item.product.unitEn : item.product.unit;
              const farmerDisplay = lang === 'en' && item.product.farmerNameEn ? item.product.farmerNameEn : item.product.farmerName;
              
              return (
                <div
                  key={item.product.id}
                  className="bg-white rounded-2xl p-4 shadow-3xs border border-outline-variant/20 flex gap-3 relative overflow-hidden group hover:shadow-xs transition-all duration-200 animate-fade-in"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-surface-container border border-surface-container-high shadow-3xs">
                    <img
                      alt={nameDisplay}
                      className="w-full h-full object-cover"
                      src={item.product.image}
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-grow flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="font-bold text-xs text-on-surface leading-tight pr-4">{nameDisplay}</h3>
                        <button
                          className="text-error active:scale-90 transition-transform cursor-pointer hover:bg-error/5 p-1 rounded-full -mt-1 -mr-1"
                          onClick={() => onRemoveItem(item.product.id)}
                          title={lang === 'bn' ? 'মুছে ফেলুন' : 'Remove item'}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="text-on-surface-variant text-[10px] font-medium mt-0.5">
                        {lang === 'bn' ? `চাষী: ${farmerDisplay}` : `Grower: ${farmerDisplay}`}
                      </p>
                    </div>
                    
                    <div className="flex justify-between items-end mt-2">
                      <span className="text-primary font-bold text-sm">৳{item.product.price * item.quantity}</span>
                      
                      {/* Compact size Stepper counter on mobile */}
                      <div className="flex items-center bg-surface-container-low rounded-full px-1 py-0.5 border border-outline-variant/60 shadow-3xs">
                        <button
                          className="w-7 h-7 flex items-center justify-center text-primary hover:bg-white active:scale-90 rounded-full transition-all cursor-pointer disabled:opacity-30"
                          disabled={item.quantity <= 1}
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus size={13} strokeWidth={2.5} />
                        </button>
                        <span className="px-2 font-extrabold text-[11px] text-on-surface">{item.quantity} {unitDisplay}</span>
                        <button
                          className="w-7 h-7 flex items-center justify-center text-primary hover:bg-white active:scale-90 rounded-full transition-all cursor-pointer"
                          onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <Plus size={13} strokeWidth={2.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </section>

        {cart.length > 0 && (
          <>
            {/* Delivery Address Block - Interactive & Functional */}
            <section className="mb-6 animate-fade-in" id="cart-shipping-address">
              <div className="flex justify-between items-center mb-2.5">
                <h2 className="font-bold text-sm text-on-surface flex items-center gap-1.5">
                  <MapPin size={15} className="text-primary" />
                  {lang === 'bn' ? 'ডেলিভারি ঠিকানা' : 'Delivery Address'}
                </h2>
                {!isEditingAddress && (
                  <button
                    className="text-primary font-bold text-xs cursor-pointer hover:underline"
                    onClick={handleEditAddressClick}
                  >
                    {lang === 'bn' ? 'সম্পাদনা করুন' : 'Edit Address'}
                  </button>
                )}
              </div>

              {isEditingAddress ? (
                /* Editable form state */
                <div className="bg-white rounded-2xl p-4 shadow-3xs border border-primary/20 space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant">
                      {lang === 'bn' ? 'বাসা / ফ্ল্যাট / রোড নম্বর' : 'House / Flat / Road No.'}
                    </label>
                    <input
                      type="text"
                      className="w-full bg-surface-container h-10 px-3 rounded-xl text-xs font-bold text-on-surface border border-outline-variant outline-none focus:border-primary transition-all"
                      value={tempLine1}
                      onChange={(e) => setTempLine1(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: বাসা #১২, রোড #০৫' : 'e.g. House #15, Road #2'}
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-on-surface-variant">
                      {lang === 'bn' ? 'এলাকা / জেলা / শহর / পোস্টাল কোড' : 'Area / District / City / Postal Code'}
                    </label>
                    <input
                      type="text"
                      className="w-full bg-surface-container h-10 px-3 rounded-xl text-xs font-bold text-on-surface border border-outline-variant outline-none focus:border-primary transition-all"
                      value={tempLine2}
                      onChange={(e) => setTempLine2(e.target.value)}
                      placeholder={lang === 'bn' ? 'যেমন: ধানমন্ডি, ঢাকা ১২০৯' : 'e.g. Banani, Dhaka 1213'}
                    />
                  </div>
                  <div className="flex gap-2 justify-end pt-1">
                    <button
                      type="button"
                      className="px-3 h-8 text-[11px] font-bold text-on-surface-variant hover:bg-surface-container rounded-full transition-all cursor-pointer"
                      onClick={() => setIsEditingAddress(false)}
                    >
                      {lang === 'bn' ? 'বাতিল' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      className="px-4.5 h-8 text-[11px] font-bold bg-primary text-white rounded-full flex items-center gap-1 hover:brightness-105 transition-all shadow-xs cursor-pointer"
                      onClick={handleSaveAddress}
                    >
                      <Check size={12} />
                      <span>{lang === 'bn' ? 'সংরক্ষণ' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              ) : (
                /* Saved address card state */
                <div className="bg-white rounded-2xl p-4 shadow-3xs border border-outline-variant/20 flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary text-sm flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-xs text-on-surface">{addressLine1}</p>
                    <p className="text-on-surface-variant text-[11px] font-medium mt-0.5">{addressLine2}</p>
                  </div>
                </div>
              )}
            </section>

            {/* Payment Method Selector block */}
            <section className="mb-6 animate-fade-in" id="cart-payment-method">
              <h2 className="font-bold text-sm text-on-surface mb-2.5 flex items-center gap-1.5">
                <CreditCard size={15} className="text-secondary" />
                {lang === 'bn' ? 'পেমেন্ট পদ্ধতি' : 'Payment Method'}
              </h2>
              <div className="bg-white rounded-2xl p-3.5 shadow-3xs border border-secondary/20 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <img
                    alt="bkash logo"
                    className="w-9 h-9 rounded-lg object-contain border p-1"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQ52g9P_hNid8P3Qv1m_Jdf59-B4kSDvI3z4l5X_PbeXU9lCO3R_7tGqH7T91h_PWe"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  <div>
                    <p className="font-bold text-xs text-on-surface">
                      {lang === 'bn' ? 'বিকাশ ওয়ালেট (রিয়েলটাইম)' : 'bKash Mobile Wallet (Instant)'}
                    </p>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                      {lang === 'bn' ? 'অর্ডার করার পর বিকাশ পেমেন্ট সম্পন্ন হবে' : 'Trigger secure bKash OTP gateway on submit'}
                    </p>
                  </div>
                </div>
                <div className="w-4.5 h-4.5 rounded-full border-4 border-secondary flex items-center justify-center bg-white shadow-2xs">
                  <div className="w-2 h-2 bg-secondary rounded-full"></div>
                </div>
              </div>
            </section>

            {/* Price Order Summary */}
            <section className="bg-white border border-outline-variant/25 rounded-2xl p-4 shadow-3xs space-y-2.5" id="cart-order-summary">
              <h2 className="font-bold text-xs text-on-surface mb-1 flex items-center gap-1">
                <BadgePercent size={14} className="text-primary-semibold" />
                {lang === 'bn' ? 'অর্ডার সারসংক্ষেপ' : 'Order Breakdown'}
              </h2>
              <div className="flex justify-between text-on-surface-variant text-[11px] font-semibold">
                <span>{lang === 'bn' ? 'উপ-মোট মূল্য (Subtotal)' : 'Subtotal Amount'}</span>
                <span>৳{subTotal}</span>
              </div>
              <div className="flex justify-between text-on-surface-variant text-[11px] font-semibold">
                <span>{lang === 'bn' ? 'হোম কুরিয়ার কুরিয়ার ফি' : 'Home Express Courier Fee'}</span>
                <span>৳{deliveryFee}</span>
              </div>
              <div className="flex justify-between text-secondary text-[11px] font-bold">
                <span>{lang === 'bn' ? 'স্বয়ংক্রিয় প্রমো ডিসকাউন্ট' : 'Automatic Promo Discount'}</span>
                <span>-৳{discount}</span>
              </div>
              
              <div className="pt-2 border-t border-outline-variant/60 flex justify-between items-center">
                <span className="font-bold text-on-surface text-xs">{lang === 'bn' ? 'সর্বমোট পরিশোধযোগ্য' : 'Total Payable Amount'}</span>
                <span className="font-bold text-base text-primary">৳{grandTotal}</span>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Checkout Sticky Bottom Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-surface-container-high shadow-[0px_-4px_16px_rgba(0,0,0,0.06)] p-margin-mobile pb-10 flex flex-col gap-sm">
          <div className="flex justify-between items-center max-w-screen-md mx-auto w-full">
            <div className="flex flex-col pr-4">
              <span className="text-[10px] font-bold text-on-surface-variant leading-none uppercase tracking-wide">
                {lang === 'bn' ? 'পরিশোধে বরাদ্দ' : 'Total Price'}
              </span>
              <span className="text-base font-extrabold text-on-surface mt-1">৳{grandTotal}</span>
            </div>
            
            <button
              id="cart-checkout-btn"
              className="bg-primary-container text-white text-xs font-extrabold px-6 py-3.5 rounded-full shadow-md active:scale-[0.98] transition-all duration-200 cursor-pointer hover:brightness-105 flex-1 max-w-[200px] flex items-center justify-center gap-1.5"
              onClick={handleCheckout}
            >
              <span>{lang === 'bn' ? 'পেমেন্ট করুন ও বুকিং দিন' : 'Pay & Pre-order Now'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
