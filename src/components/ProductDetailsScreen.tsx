import React, { useState } from 'react';
import { MangoProduct, ScreenId } from '../types';
import { ArrowLeft, Share2, ShoppingCart, MapPin, Star, MessageSquare, ShieldCheck, Sprout, Scale, CheckCircle2 } from 'lucide-react';

interface ProductDetailsScreenProps {
  product: MangoProduct;
  cartCount: number;
  onBack: () => void;
  onAddToCart: (product: MangoProduct) => void;
  onNavigate: (screen: ScreenId) => void;
  lang: 'bn' | 'en';
}

export default function ProductDetailsScreen({
  product,
  cartCount,
  onBack,
  onAddToCart,
  onNavigate,
  lang,
}: ProductDetailsScreenProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const images = [
    product.image,
    'https://lh3.googleusercontent.com/aida-public/AB6AXuC6ei-1_2goQV2rtT5osX52WDQn2lVwHD7HRAbuz2X1wRgry79Wf0xs4FeCVIZ2XajvL1RSn7Cu-KbjmEbVL0p2Er23pdZZsCSgbnS0JdhGJhNzjQum9DG73p2APflwbQEb5LBZQ4mSGfCwiAX3is398Qbv9k5wfaey_QPyvTindVOIL3-mz5SYNbcTupK5UK7dXSsm83ArBfz0WXrno0vI_5ygxfsOAKq3p0KST4InMY3tae_Ic_j0HoHjt1B0DypGI6keITXRlqY',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuCuZ-CM9yrvKnXmuZP1Q4GkpLRP7GMo71nWZcHM9O4e8P5JvKB3L-Dt2PkDXtUApxqp0ELRDNv2JzfcjAYKjYHVN3OG-E4_GsJcwsKvOS0-bt61hhFknC4m79d-DB55Yil_99ZcGFYGUbR46Y1oVMzbh5OKhUhD0eIBsgA-Bg1GCXXhOyyb4n70aFciffX54pwOt8ndQqvKDNtDJWqofuXksrfDctVbE9TA1qreWlPXF33v2OaB2KBuiKAuwrSkt_A5788XjfAi8mE',
  ];

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollLeft = e.currentTarget.scrollLeft;
    const width = e.currentTarget.clientWidth;
    const index = Math.round(scrollLeft / width);
    setActiveImageIndex(index);
  };

  const handleAddToCartAndGoToCart = () => {
    onAddToCart(product);
    onNavigate('cart_screen_buyer');
  };

  const handleAddOnly = () => {
    onAddToCart(product);
  };

  const nameDisplay = lang === 'en' && product.nameEn ? product.nameEn : product.name;
  const descriptionDisplay = lang === 'en' && product.descriptionEn ? product.descriptionEn : product.description;
  const farmerNameDisplay = lang === 'en' && product.farmerNameEn ? product.farmerNameEn : product.farmerName;
  const farmerLocationDisplay = lang === 'en' && product.farmerLocationEn ? product.farmerLocationEn : product.farmerLocation;
  const unitDisplay = lang === 'en' && product.unitEn ? product.unitEn : product.unit;

  return (
    <div id="screen-product_details_screen" className="screen-view min-h-screen bg-surface pb-36 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 top-0 left-0 w-full z-50 fixed shadow-2xs">
        <div className="flex justify-between items-center px-margin-mobile h-full w-full">
          <button
            id="details-back-btn"
            className="active:scale-95 duration-150 p-2 rounded-full hover:bg-surface-container-low cursor-pointer flex items-center justify-center text-primary"
            onClick={onBack}
          >
            <ArrowLeft size={22} />
          </button>
          <img
            id="details-header-logo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIPEdHOrQ5D35CZlMqHPkBEUq7MMxZJfsGIL1Qc76UTCIOXwMsClAmGkXqAF3dshXF140SN1FE287WKpRFj8XB3cuCtzyy4fnZCoJO94qw-MID3Xh1JRrOM0FYwL3JWr--28b9XYOiR4tphuRjsF6U4QUTIYjb5KBaPgk6QLAYI7BOKWnLX5LrIVV9_tynaz3uSMYIykHNUA1tqQTdD8OjQcEr4DQSoNkUZeD3YFonf-zlK88cCXBj0DzbKV5__Smfcj2RylbfAOE"
            alt="ই-আম বাজার"
            className="h-10 w-auto object-contain"
          />
          <div className="flex items-center gap-1">
            <button
              id="details-share-btn"
              className="active:scale-95 duration-150 p-2 rounded-full hover:bg-surface-container-low cursor-pointer flex items-center justify-center text-primary"
              onClick={() => {
                if (lang === 'bn') {
                  alert('শেয়ার লিংক কপি করা হয়েছে!');
                } else {
                  alert('Share link successfully copied!');
                }
              }}
            >
              <Share2 size={20} />
            </button>
            <button
              id="details-cart-btn"
              className="active:scale-95 duration-150 p-2 rounded-full hover:bg-surface-container-low cursor-pointer relative flex items-center justify-center text-primary"
              onClick={() => onNavigate('cart_screen_buyer')}
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute top-1.5 right-1.5 bg-error text-white font-bold rounded-full w-4 h-4 text-[9px] flex items-center justify-center border border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="pt-14">
        {/* Gallery Slider with Indicators */}
        <section className="relative bg-white border-b border-surface-container-high" id="details-image-gallery">
          <div
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-none"
            onScroll={handleScroll}
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {images.map((img, idx) => (
              <div key={idx} className="flex-shrink-0 w-full aspect-square snap-center">
                <img className="w-full h-full object-cover" src={img} alt={`${nameDisplay} slide ${idx + 1}`} referrerPolicy="no-referrer" />
              </div>
            ))}
          </div>
          {/* Indicator Dot Badges */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 bg-black/30 px-3 py-1.5 rounded-full backdrop-blur-xs">
            {images.map((_, idx) => (
              <div
                key={idx}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  idx === activeImageIndex ? 'w-4.5 bg-white' : 'bg-white/45'
                }`}
              ></div>
            ))}
          </div>
        </section>

        {/* Product Details Header Info */}
        <section className="px-margin-mobile py-5 bg-white shadow-3xs mb-3" id="details-header-section">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h2 className="font-bold text-base text-on-surface mb-1 leading-tight pr-4">
                {nameDisplay} {lang === 'bn' ? '- প্রিমিয়াম কোয়ালিটি' : '- Premium Quality'}
              </h2>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-md bg-secondary/10 text-secondary font-bold text-[10px]">
                  {lang === 'bn' ? 'স্টক আছে' : 'In Stock'}
                </span>
                <span className="text-on-surface-variant font-bold text-[10px] flex items-center gap-1">
                  <CheckCircle2 size={12} className="text-secondary" /> {lang === 'bn' ? 'ভেরিফাইড বাগানের আসল লট' : 'Verified Natural Orchard Lot'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-baseline gap-1 mt-3">
            <span className="text-primary font-bold text-2xl">৳{product.price}</span>
            <span className="text-on-surface-variant font-bold text-xs">/{unitDisplay}</span>
          </div>

          <p className="mt-4 text-xs font-medium text-on-surface-variant leading-relaxed">
            {descriptionDisplay}
          </p>
        </section>

        {/* Farmer Profile Card */}
        <section className="px-margin-mobile py-4 bg-white border-y border-surface-container-high shadow-3xs mb-3" id="details-farmer-profile">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden bg-surface-container shadow-2xs">
                <img className="w-full h-full object-cover" src={product.farmerImage} alt={farmerNameDisplay} referrerPolicy="no-referrer" />
              </div>
              <div>
                <h3 className="font-bold text-xs text-on-surface">{farmerNameDisplay}</h3>
                <p className="text-on-surface-variant font-medium text-[10px] flex items-center gap-0.5 mt-0.5">
                  <MapPin size={10} className="text-primary" /> {farmerLocationDisplay}
                </p>
              </div>
            </div>
            <div className="text-right flex flex-col items-end gap-1">
              <div className="flex items-center text-primary">
                <Star size={13} fill="currentColor" />
                <span className="font-extrabold text-xs ml-0.5">৪.৯</span>
              </div>
              <button
                className="flex items-center gap-1 px-3 py-1 rounded-full border border-secondary text-secondary font-bold text-[10px] hover:bg-secondary/5 active:scale-95 transition-all cursor-pointer"
                onClick={() => onNavigate('messages_screen_buyer')}
              >
                <MessageSquare size={10} />
                {lang === 'bn' ? 'চ্যাট করুন' : 'Chat Now'}
              </button>
            </div>
          </div>
        </section>

        {/* Features Bento Cards Grid */}
        <section className="px-margin-mobile py-2 grid grid-cols-2 gap-3" id="details-bento-features">
          <div className="bg-white p-3 p-md rounded-2xl shadow-3xs border border-surface-container-high flex flex-col justify-center">
            <Sprout size={20} className="text-secondary mb-1.5" />
            <p className="font-bold text-xs text-on-surface">{lang === 'bn' ? '১০০% অর্গানিক' : '100% Organic'}</p>
            <p className="text-on-surface-variant text-[10px] font-medium leading-tight">
              {lang === 'bn' ? 'সরাসরি নিজস্ব বাগান থেকে' : 'Straight from verified orchards'}
            </p>
          </div>
          <div className="bg-white p-3 p-md rounded-2xl shadow-3xs border border-surface-container-high flex flex-col justify-center">
            <Scale size={20} className="text-primary mb-1.5" />
            <p className="font-bold text-xs text-on-surface">{lang === 'bn' ? 'সরাসরি সঠিক ওজন' : 'Accurate Weighing'}</p>
            <p className="text-on-surface-variant text-[10px] font-medium leading-tight">
              {lang === 'bn' ? 'ডিজিটাল পরিমাপ অনুযায়ী' : '100% digital weight assurance'}
            </p>
          </div>
        </section>

        {/* Delivery Terms Alert */}
        <section className="px-margin-mobile py-2" id="details-return-policy">
          <div className="bg-secondary/5 border border-secondary/15 p-4 rounded-2xl flex gap-3 items-start shadow-2xs">
            <div className="p-2 bg-white rounded-full text-secondary shadow-3xs flex-shrink-0">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="font-bold text-xs text-secondary mb-0.5">
                {lang === 'bn' ? 'রিটার্ন পলিসি ও গ্যারান্টি' : 'Replacement Guarantee'}
              </h4>
              <p className="text-[10px] text-on-surface-variant font-medium leading-normal">
                {lang === 'bn' 
                  ? 'আম পচা, ঝড়া বা রাসায়নিক মিশ্রিত প্রমাণিত হলে কোনো প্রশ্ন ছাড়াই ২৪ ঘণ্টার মধ্যে ১০০% টাকা ফেরত গ্যারান্টি।' 
                  : 'If mangoes are found rotten, sour, or chemically treated, receive a 100% replacement or refund within 24 hours with zero hassle.'}
              </p>
            </div>
          </div>
        </section>

        {/* Customer Reviews Section */}
        <section className="px-margin-mobile py-4 mb-4" id="details-reviews-list">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-sm text-on-surface">
              {lang === 'bn' ? 'ক্রেতাদের মতামত (২৫)' : 'Verified Reviews (25)'}
            </h3>
            <span className="text-xs text-primary font-bold cursor-pointer hover:underline">
              {lang === 'bn' ? 'সব দেখুন' : 'See All'}
            </span>
          </div>
          <div className="space-y-3">
            {/* Review Card 1 */}
            <div className="bg-white p-3.5 rounded-2xl shadow-3xs border border-surface-container-high/65">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden shadow-2xs">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-S4wP1HQgskewLXjm9JcJRhQaTVu77xzx7fo7he7-iImoa_QdbV94m_JBdiY0oKaoDGelscGhiD7FRqhe-p4NXkmusF4ed9-AdaJnLV1_lEZZgEznQF-8WvQOStGiIa-ykF8NouXC_f7_5EVPTnrA2ND0gAooezjTUlBUVqdXyG3iZakmWBDbO9Rm82oOaRsxXua2ae2GP881JGL-V0j8kb2GKPMS01RW2c4I1MMhHhGmF0h_3Cn64OgP3Y6tXeHUA5_msBtGQRM"
                      alt="Sadia Islam"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-on-surface">
                      {lang === 'bn' ? 'সাদিয়া ইসলাম' : 'Sadia Islam'}
                    </h4>
                    <p className="text-[9px] text-on-surface-variant">
                      {lang === 'bn' ? '২ দিন আগে' : '2 days ago'}
                    </p>
                  </div>
                </div>
                <div className="flex text-primary">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={11} fill="currentColor" />
                  ))}
                </div>
              </div>
              <p className="text-[11px] font-medium text-on-surface leading-normal">
                {lang === 'bn' 
                  ? 'অসাধারণ মিষ্টি আম! একদম তাজা এবং পচে যাওয়ার কোনো চিহ্ন নেই। প্যাকেজিং খুব সুন্দর ছিল।' 
                  : 'Extremely sweet mangoes! Packaged beautifully, completely fresh, and arrived right on time.'}
              </p>
            </div>

            {/* Review Card 2 */}
            <div className="bg-white p-3.5 rounded-2xl shadow-3xs border border-surface-container-high/65">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high overflow-hidden shadow-2xs">
                    <img
                      className="w-full h-full object-cover"
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLB5tfqplPSpSlbASW_nEg1cHqNteneQ3LhpP2m16S-LdIr2XN_wPo6rUx9dOmC-QlXTCepkLYZvK0MLNTwLuvip9fw-Lg29y8luDihPKGfcd9I8rnbhCPhQ4xaTmSq9swfS10TMtPr0u8NU_8U2InVmrV7UUwYNJmLtfaqxm1yLjxwgje0BqbL40-vkL5EkKfxGYjx5l6R2zQw29GFfFFvWoOy8Zu36z_PnNMDyoZzU4i9ITQ3uceLd5GF4d7lhgOgDmOGyEsA3w"
                      alt="Tanveer Ahmed"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-on-surface">
                      {lang === 'bn' ? 'তানভীর আহমেদ' : 'Tanveer Ahmed'}
                    </h4>
                    <p className="text-[9px] text-on-surface-variant">
                      {lang === 'bn' ? '৫ দিন আগে' : '5 days ago'}
                    </p>
                  </div>
                </div>
                <div className="flex text-primary">
                  {[1, 2, 3, 4].map((s) => (
                    <Star key={s} size={11} fill="currentColor" />
                  ))}
                  <Star size={11} />
                </div>
              </div>
              <p className="text-[11px] font-medium text-on-surface leading-normal">
                {lang === 'bn' 
                  ? 'আমগুলো বেশ ভালো ছিল, তবে ১টি আম একটু নরম হয়ে গিয়েছিল। বাকি সব পারফেক্ট।' 
                  : 'Great lot! One mango was a bit soft but others were rock-solid, super sweet and aromatic.'}
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Sticky Bottom Actions Bar */}
      <footer className="fixed bottom-0 left-0 w-full bg-white border-t border-surface-container-high shadow-[0px_-4px_16px_rgba(0,0,0,0.05)] px-margin-mobile py-4 z-50 rounded-t-2xl">
        <div className="flex gap-4 max-w-screen-md mx-auto">
          <button
            className="flex-1 h-12 rounded-full border border-secondary text-secondary font-bold text-sm hover:bg-secondary/5 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1.5"
            onClick={handleAddOnly}
          >
            <ShoppingCart size={16} />
            <span>{lang === 'bn' ? 'কার্টে রাখুন' : 'Add to Cart'}</span>
          </button>

          <button
            className="flex-1 h-12 rounded-full bg-primary-container text-white font-bold text-sm shadow-md active:scale-95 transition-all cursor-pointer hover:brightness-105 flex items-center justify-center gap-1.5"
            onClick={handleAddToCartAndGoToCart}
          >
            {lang === 'bn' ? 'এখনি বুকিং দিন' : 'Pre-order Now'}
          </button>
        </div>
      </footer>
    </div>
  );
}
