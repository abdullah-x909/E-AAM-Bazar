import React, { useState } from 'react';
import { MangoProduct, Farmer, ScreenId } from '../types';
import { Search, ShoppingCart, MessageSquare, User, Heart, Star, CheckCircle, Headphones, MapPin, Sparkles, SlidersHorizontal, ChevronsRight, Home } from 'lucide-react';

import regeneratedImageLokkhonbhog from '../assets/images/regenerated_image_1780202745235.jpg';
import regeneratedImageGourmoti from '../assets/images/regenerated_image_1780202749596.jpg';
import regeneratedImageRupali from '../assets/images/regenerated_image_1780202761790.jpg';
import regeneratedImageMohonbhog from '../assets/images/regenerated_image_1780202767249.jpg';

interface BuyerHomeScreenProps {
  products: MangoProduct[];
  farmers: Farmer[];
  cartCount: number;
  favorites: string[];
  onToggleFavorite: (id: string) => void;
  onAddToCart: (product: MangoProduct) => void;
  onSelectProduct: (product: MangoProduct) => void;
  onNavigate: (screen: ScreenId) => void;
  lang: 'bn' | 'en';
}

const CATEGORIES = [
  { id: 'all', label: 'সব দেখুন', labelEn: 'All Mangoes', icon: true },
  { id: 'himsagar', label: 'হিমসাগর (ক্ষীরসাপাতি)', labelEn: 'Himsagar (Khirsapat)', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCP5Wnn1d5YbAldoxNiwLvCPAg0Z5snMeU0UAtnKzaxvZU1dBBJJX2hQJ7hpdTG9MZrRVhmwHal6NQ3tjzO3MQ_AxFf-0Ijd7UQEfNmBXsl9OQZz1MKy2UsA5jDkUspvmIu6Z5t0kgITdR7DdtxFWvSRvzPhqto60dD0ipmlxin9DAmLa89QsKKMG45LijIhG45XkTUyncXetaJeSmPObAhyuAphfARpkekXnihszfakbSzFLM8ygQN22R1CMKzdRKoci9CG__-GGA' },
  { id: 'langra', label: 'ল্যাংড়া', labelEn: 'Langra', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY3TYBYp7VHHivrehAyaB0ygcOqbnj_d-iYhffXGKfJ57c8e8o2XTEA9uzDP2Ujxm1VTx1jBvV9BiRF890Rmd-iM8ngE34Z4WfyqPqROzpRaiFwLn_YnLWezBmKvpZP4gRqmSXQosNx_43aPrrij1AVHsgUCbK1P3M1_B7ViZltExEbg07xjocwhgz_CDofpXZdO0ZaLGcQE8mu7c90Yq19nD4VSN6j6Zki7gCda_QeqpJzoQxfh1C5GuW-WWpyloVmDCU6Hqtih8' },
  { id: 'fazli', label: 'ফজলি', labelEn: 'Fazli', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBZeA8N9simSBXurG5JO8CVMDFCK05V1uQl9UDyo1Wdnb8tx2I_yIptyJLnSx4wgnguiPrCUYgwf_YCLknunMdooFeyi4Zj7nuGX0dDlX8DLDQgjWX0sDS-kl9D1vpjMGuLEborwGdklqlbW83JsPpqW1Ja3cfZ6QSdWc8ED7KdPT6fxeSCC8_iiVbEdTI2SaS6IgwR_R2GtrJOzIfXkD9RGyXojtrsZPe77zzGl5weMK_8zNrT6xNyesqd4xNhWqXomwrMwhJW_fA' },
  { id: 'gopalbhog', label: 'গোপালভোগ', labelEn: 'Gopalbhog', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=150&q=80' },
  { id: 'lokkhonbhog', label: 'লক্ষণভোগ (লখনা)', labelEn: 'Lokkhonbhog', image: regeneratedImageLokkhonbhog },
  { id: 'gourmoti', label: 'গৌড়মতি', labelEn: 'Gourmoti', image: regeneratedImageGourmoti },
  { id: 'rupali', label: 'রূপালী', labelEn: 'Rupali (Amrapali)', image: regeneratedImageRupali },
  { id: 'mohonbhog', label: 'মোহনভোগ', labelEn: 'Mohonbhog', image: regeneratedImageMohonbhog },
  { id: 'bari4', label: 'বারি আম-৪ (হাইব্রিড)', labelEn: 'Bari Mango-4', image: 'https://images.unsplash.com/photo-1534531173927-aeb928d54385?auto=format&fit=crop&w=150&q=80' },
  { id: 'bari11', label: 'বারি আম-১১ (হাইব্রিড)', labelEn: 'Bari Mango-11', image: 'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=150&q=80' },
  { id: 'bari13', label: 'বারি আম-১৩ (হাইব্রিড)', labelEn: 'Bari Mango-13', image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=150&q=80' }
];

export default function BuyerHomeScreen({
  products,
  farmers,
  cartCount,
  favorites,
  onToggleFavorite,
  onAddToCart,
  onSelectProduct,
  onNavigate,
  lang,
}: BuyerHomeScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredProducts = products.filter((p) => {
    const pName = lang === 'en' && p.nameEn ? p.nameEn : p.name;
    const pFarmer = lang === 'en' && p.farmerNameEn ? p.farmerNameEn : p.farmerName;
    const matchesSearch = pName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          pFarmer.toLowerCase().includes(searchQuery.toLowerCase());
    if (selectedCategory === 'all') return matchesSearch;

    // Map selected category keys to matching search queries
    const categoryMapping: Record<string, string[]> = {
      langra: ['ল্যাংড়া', 'ল্যাংরা', 'Langra'],
      himsagar: ['হিমসাগর', 'ক্ষীরসাপাতি', 'খিরসাপাত', 'Himsagar', 'Khirsapat'],
      fazli: ['ফজলি', 'Fazli'],
      gopalbhog: ['গোপালভোগ', 'Gopalbhog'],
      lokkhonbhog: ['লক্ষণভোগ', 'লখনা', 'Lokkhonbhog'],
      gourmoti: ['গৌড়মতি', 'গৌড়মতি', 'Gourmoti'],
      rupali: ['রূপালী', 'আম্রপালি', 'রুপালী', 'Rupali', 'Amrapali'],
      mohonbhog: ['মোহনভোগ', 'Mohonbhog'],
      bari4: ['বারি আম-৪', 'বারি-৪', 'বারি ৪', 'Bari Mango-4'],
      bari11: ['বারি আম-১১', 'বারি-১১', 'বারি ১১', 'Bari Mango-11'],
      bari13: ['বারি আম-১৩', 'বারি-১৩', 'বারি ১৩', 'Bari Mango-13']
    };

    const filterKeywords = categoryMapping[selectedCategory] || [];
    return matchesSearch && filterKeywords.some(keyword => p.name.includes(keyword) || (p.nameEn && p.nameEn.includes(keyword)));
  });

  return (
    <div id="screen-buyer_home_screen" className="screen-view min-h-screen bg-surface pb-28 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high top-0 z-50 flex justify-between items-center px-margin-mobile h-14 w-full sticky shadow-2xs">
        <div className="flex items-center gap-2">
          <img
            id="buyer-header-logo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDJVSJS20H1ELlIeBJB3HjnsJrQd5efYCSqp2bf9LtYyz6OEdwjEulviGXPvWtHVvQR1Ple4l2vU74fMeQ5soUAjpQxrPyGv9zdFU_p1udoPQmicxdV27VkCtrLbXcmKHjruO1DJ7NbeiFu_cKefMSzVej3phc0wBve0dFZDJ5HBI4tVGAAQ5aEMCzY7-6voggLwQ_gPcZVeiB6zgwkgD8KJx8JIiIBjRCV6jjizrS_BURFWLiaHlAaWNi9DAJIpNlfz2O9G4CyYs"
            alt="ই-আম বাজার লোগো"
            className="w-7 h-7 object-contain"
          />
          <span id="buyer-header-title" className="font-title-lg text-primary font-bold leading-none" style={{ fontSize: '1.2rem' }}>
            {lang === 'bn' ? 'ই-আম বাজার' : 'e-Mango Bazaar'}
          </span>
        </div>

        {/* Desktop Search */}
        <div className="flex-1 mx-4 max-w-md hidden md:block" id="buyer-desktop-search">
          <div className="relative flex items-center">
            <input
              id="desktop-search-input"
              className="w-full bg-surface-container rounded-full py-2 pl-10 pr-4 border-none focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
              placeholder={lang === 'bn' ? 'আম বা চাষীর নাম খুঁজুন...' : 'Search mango or farmer...'}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute left-3.5 text-on-surface-variant w-4 h-4" />
          </div>
        </div>

        <div className="flex items-center gap-1">
          <button
            id="buyer-cart-icon-btn"
            className="text-primary hover:bg-surface-container-high p-2.5 rounded-full transition-all active:scale-95 cursor-pointer relative flex items-center justify-center"
            onClick={() => onNavigate('cart_screen_buyer')}
            title={lang === 'bn' ? 'কার্ট' : 'Cart'}
          >
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span id="buyer-cart-badge" className="absolute top-1.5 right-1.5 bg-error text-white font-bold rounded-full w-4.5 h-4.5 text-[9px] flex items-center justify-center border border-white">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Sticky Search Bar */}
      <div className="md:hidden px-margin-mobile py-2 bg-white sticky top-[56px] z-40 border-b border-surface-container-high/60 flex gap-2 items-center" id="buyer-mobile-search">
        <div className="relative flex-1 flex items-center">
          <input
            id="mobile-search-input"
            className="w-full h-11 bg-surface-container-low rounded-xl pl-10 pr-4 text-xs font-medium focus:ring-2 focus:ring-primary/25 outline-none text-on-surface"
            placeholder={lang === 'bn' ? 'আপনার প্রিয় আম খুঁজুন...' : 'Search your favorite mango...'}
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Search className="absolute left-3.5 text-on-surface-variant w-4 h-4" />
        </div>
        <button className="h-11 w-11 bg-primary/5 border border-primary/10 rounded-xl flex items-center justify-center text-primary active:scale-95 duration-100 cursor-pointer">
          <SlidersHorizontal size={18} />
        </button>
      </div>

      {/* Hero Banner Section */}
      <section className="mt-3 px-margin-mobile" id="buyer-hero-carousel">
        <div className="relative rounded-2xl overflow-hidden h-40 md:h-72 shadow-xs group">
          <img
            id="hero-banner-img"
            className="w-full h-full object-cover group-hover:scale-[1.01] transition-transform duration-700"
            alt="Rajshahi Mango Orchard"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBT89Lx4soTgJYNEBa_UWMhO_L4P2vPDHmm5F6ILWo2LoRhjU_EavtjQazrJ6R0pluiuyZRcS-rEv3nh2kgMH__edIze2w57I2Nfu6pcNgAcOUkPu06_FIGTW4PMoF4l5f9I72CuoEHxBcZzQbX8v_DHOKJ8a14fRkulnp0Wm5AmXNNKo0AmSzQOmT5oDyxlraKEfWHtnf8eBlUkIxaw_pQWrVpG7IFA74xD32AkAxS3b8_0XrUzr0ulPXSj-0YB-adigymqwtFINY"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent flex flex-col justify-center px-5">
            <span className="text-white bg-primary px-2 py-0.5 rounded-full text-[10px] font-bold w-fit mb-1.5 tracking-wide flex items-center gap-1 shadow-sm">
              <Sparkles size={10} /> {lang === 'bn' ? 'সিজনাল উৎসব' : 'Seasonal Festival'}
            </span>
            <h1 className="text-white font-bold text-lg md:text-3xl mb-1 md:mb-3 leading-tight max-w-[240px] md:max-w-md">
              {lang === 'bn' ? 'শতভাগ তাজা আম সরাসরি বাগান থেকে' : '100% Fresh Mangoes Direct from Garden'}
            </h1>
            <p className="text-white/85 text-[11px] md:text-sm max-w-[200px] md:max-w-xs leading-normal">
              {lang === 'bn' ? '১০০% কেমিক্যালমুক্ত ফল, সরাসরি কৃষকের বাগান থেকে আপনার দুয়ারে।' : '100% Chemical-free premium fruits, straight from farmer orchards to your doorstep.'}
            </p>
          </div>
          {/* Slider Dots indicators */}
          <div className="absolute bottom-3 right-4 flex gap-1.5">
            <div className="w-5 h-1.5 rounded-full bg-primary shadow-sm"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-white/40"></div>
          </div>
        </div>
      </section>

      {/* Categories Horizontal Slider */}
      <section className="mt-6 px-margin-mobile" id="buyer-categories-section">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-sm text-on-surface flex items-center gap-1.5">
            <Sparkles size={16} className="text-primary-semibold" />
            {lang === 'bn' ? 'জনপ্রিয় জাতসমূহ' : 'Popular Varieties'}
          </h2>
          <span className="text-xs text-primary font-bold flex items-center gap-0.5">
            {lang === 'bn' ? 'ফিল্টার করুন' : 'Filter Selection'}
          </span>
        </div>
        
        {/* Momentum Horizontal Scroll */}
        <div className="flex overflow-x-auto gap-4 py-1.5 scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            const catLabel = lang === 'en' && cat.labelEn ? cat.labelEn : cat.label;
            return (
              <button
                key={cat.id}
                className="flex flex-col items-center gap-1.5 group flex-shrink-0 cursor-pointer"
                onClick={() => setSelectedCategory(cat.id)}
              >
                <div className={`w-14 h-14 rounded-full overflow-hidden shadow-2xs group-active:scale-95 transition-all duration-150 border-2 flex items-center justify-center ${isActive ? 'border-primary ring-2 ring-primary/15 bg-primary/5' : 'border-outline-variant/30 bg-white'}`}>
                  {cat.icon ? (
                    <Sparkles size={20} className={isActive ? 'text-primary' : 'text-on-surface-variant'} />
                  ) : (
                    <img
                      className="w-full h-full object-cover"
                      alt={catLabel}
                      src={cat.image}
                      referrerPolicy="no-referrer"
                    />
                  )}
                </div>
                <span className={`text-[10px] font-bold tracking-tight whitespace-nowrap px-1 transition-colors ${isActive ? 'text-primary font-extrabold' : 'text-on-surface-variant'}`}>
                  {catLabel}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Verified Sellers/Farmers Section */}
      <section className="mt-6 bg-surface-container-lowest/50 py-5 border-y border-surface-container-high/60" id="buyer-farmers-section">
        <div className="px-margin-mobile flex justify-between items-center mb-3">
          <h2 className="font-bold text-sm text-on-surface flex items-center gap-1.5">
            <CheckCircle size={15} className="text-secondary" />
            {lang === 'bn' ? 'সেরা বিক্রেতা (বাগান মালিকরা)' : 'Top Certified Growers (Garden Owners)'}
          </h2>
          <span className="text-xs text-primary font-semibold flex items-center gap-0.5 cursor-pointer">
            {lang === 'bn' ? 'সব দেখুন' : 'See All'} <ChevronsRight size={14} />
          </span>
        </div>
        
        <div className="flex overflow-x-auto gap-4 px-margin-mobile scrollbar-none" style={{ WebkitOverflowScrolling: 'touch' }}>
          {farmers.map((farmer) => {
            const fName = lang === 'en' && farmer.nameEn ? farmer.nameEn : farmer.name;
            const fLoc = lang === 'en' && farmer.locationEn ? farmer.locationEn : farmer.location;
            return (
              <div
                key={farmer.id}
                className="flex-shrink-0 w-36 bg-white p-3.5 rounded-2xl shadow-sm border border-outline-variant/20 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-300 cursor-pointer"
                onClick={() => {
                  // Filter by farmer
                  setSearchQuery(fName);
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
              >
                <div className="relative mb-2">
                  <img
                    className="w-14 h-14 rounded-full object-cover border-2 border-primary/20 shadow-xs"
                    src={farmer.image}
                    alt={fName}
                    referrerPolicy="no-referrer"
                  />
                  {farmer.verified && (
                    <div className="absolute -bottom-0.5 -right-0.5 bg-secondary text-white w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                      <CheckCircle size={10} fill="currentColor" className="text-white" />
                    </div>
                  )}
                </div>
                <h3 className="font-bold text-xs text-on-surface truncate w-full">{fName}</h3>
                <p className="text-[9px] text-on-surface-variant flex items-center gap-0.5 mb-1 justify-center truncate w-full">
                  <MapPin size={8} /> {fLoc}
                </p>
                <div className="flex items-center gap-0.5 text-primary bg-primary/5 px-2 py-0.5 rounded-full w-fit">
                  <Star size={9} fill="currentColor" />
                  <span className="text-[9px] font-extrabold">{farmer.rating}</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Mango Products Grid */}
      <section className="mt-6 px-margin-mobile" id="buyer-products-section">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-sm text-on-surface">
            {lang === 'bn' ? `তাজা আমের কালেকশন (${filteredProducts.length})` : `Fresh Mango Collection (${filteredProducts.length})`}
          </h2>
          <span className="text-xs text-on-surface-variant">
            {lang === 'bn' ? 'সরাসরি বুকিং করুন' : 'Instant Pre-ordering'}
          </span>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-10 text-on-surface-variant bg-white border border-outline-variant/30 rounded-2xl flex flex-col items-center p-4">
            <Sparkles size={32} className="text-outline mb-2" />
            <p className="text-xs font-bold">
              {lang === 'bn' ? 'দুঃখিত, এই জাতের কোনো আম পাওয়া যায়নি' : 'Sorry, no matching mango results found'}
            </p>
            <button className="mt-3 text-xs bg-primary text-white px-4 py-1.5 rounded-full font-bold cursor-pointer" onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}>
              {lang === 'bn' ? 'সব আম দেখুন' : 'View All Varieties'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4 lg:grid-cols-5">
            {filteredProducts.map((p) => {
              const isFav = favorites.includes(p.id);
              const nameDisplay = lang === 'en' && p.nameEn ? p.nameEn : p.name;
              const farmerDisplay = lang === 'en' && p.farmerNameEn ? p.farmerNameEn : p.farmerName;
              const unitDisplay = lang === 'en' && p.unitEn ? p.unitEn : p.unit;
              const tagDisplay = lang === 'en' && p.tagEn ? p.tagEn : p.tag;

              return (
                <div
                  key={p.id}
                  className="bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                >
                  <div className="relative h-32 md:h-44 overflow-hidden cursor-pointer bg-surface-container" onClick={() => onSelectProduct(p)}>
                    <img
                      className="w-full h-full object-cover hover:scale-105 duration-300 transition-transform"
                      src={p.image}
                      alt={nameDisplay}
                      referrerPolicy="no-referrer"
                    />
                    <button
                      className="absolute top-2.5 right-2.5 w-7.5 h-7.5 rounded-full bg-white/85 backdrop-blur-xs flex items-center justify-center text-error cursor-pointer hover:bg-white hover:scale-105 transition-all shadow-xs z-10"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(p.id);
                      }}
                    >
                      <Heart size={14} className="text-error" fill={isFav ? "currentColor" : "none"} />
                    </button>
                    {tagDisplay && (
                      <div className="absolute bottom-2 left-2 bg-error text-white text-[9px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                        {tagDisplay}
                      </div>
                    )}
                  </div>

                  <div className="p-3 flex-grow flex flex-col justify-between">
                    <div className="cursor-pointer" onClick={() => onSelectProduct(p)}>
                      <h3 className="font-bold text-xs text-on-surface line-clamp-1">{nameDisplay}</h3>
                      <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                        {lang === 'bn' ? `বাগান: ${farmerDisplay}` : `Garden: ${farmerDisplay}`}
                      </p>
                      
                      <div className="flex items-baseline gap-1 mt-1.5">
                        <span className="text-primary font-bold text-sm">৳{p.price}</span>
                        {p.originalPrice ? (
                          <span className="text-[10px] text-on-surface-variant line-through font-normal">
                            ৳{p.originalPrice}
                          </span>
                        ) : (
                          <span className="text-[10px] text-on-surface-variant font-medium">/{unitDisplay}</span>
                        )}
                      </div>
                    </div>

                    <div className="mt-3 flex gap-2">
                      <button
                        className="w-full bg-primary/5 hover:bg-primary/10 border border-primary/10 text-primary py-2 rounded-xl flex items-center justify-center gap-1 transition-all active:scale-[0.97] cursor-pointer text-[11px] font-bold"
                        onClick={() => {
                          onAddToCart(p);
                        }}
                      >
                        <ShoppingCart size={13} strokeWidth={2.5} />
                        <span>{lang === 'bn' ? 'কার্ট করুন' : 'Add to Cart'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Dynamic Loading */}
        <div className="flex flex-col items-center justify-center py-8 gap-2">
          <div className="w-5 h-5 border-2 border-primary/25 border-t-primary rounded-full animate-spin"></div>
          <p className="text-on-surface-variant text-[10px] font-bold">
            {lang === 'bn' ? 'আরো বাগান লোড হচ্ছে...' : 'Loading more local orchards...'}
          </p>
        </div>
      </section>

      {/* Bottom Sticky Mobile Navigation */}
      <nav className="fixed bottom-3 left-4 right-4 z-50 flex justify-around items-center h-[62px] bg-[#0E1F12] border border-[#2E5E36]/30 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-3 max-w-sm mx-auto" id="buyer-bottom-nav">
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('buyer_home_screen')}
        >
          <div className="px-5 py-1.5 rounded-full bg-[#1b6d24]/40 text-[#A3E635] flex items-center justify-center shadow-inner">
            <Home size={18} strokeWidth={2.5} />
          </div>
          <span className="text-[9px] font-extrabold text-[#A3E635]">{lang === 'bn' ? 'হোম' : 'Home'}</span>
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
          <div className="flex items-center justify-center mb-1">
            <div className="w-6 h-6 rounded-full bg-[#1b6d24] text-white flex items-center justify-center text-[10px] font-black border border-[#2E5E36]">
              {lang === 'bn' ? 'তা' : 'TA'}
            </div>
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'অ্যাকাউন্ট' : 'Account'}</span>
        </button>
      </nav>

      {/* Floating Support Button */}
      <button
        id="buyer-fab"
        className="fixed bottom-20 right-4 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-all z-40 cursor-pointer hover:brightness-110"
        onClick={() => onNavigate('messages_screen_buyer')}
      >
        <Headphones size={22} />
      </button>
    </div>
  );
}
