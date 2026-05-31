import React, { useState } from 'react';
import { MangoProduct, ScreenId, ChatMessage } from '../types';
import { PlusCircle, Bell, LogOut, Calendar, DollarSign, Sprout, Star, Home, Plus, X, ArrowUpRight, MessageSquare, Edit3, Image, ClipboardCheck, Sparkles, User } from 'lucide-react';

interface FarmerDashboardProps {
  products: MangoProduct[];
  onNavigate: (screen: ScreenId) => void;
  onLogout: () => void;
  onAddProduct: (newProduct: MangoProduct) => void;
  onUpdateProduct: (updatedProduct: MangoProduct) => void; // Supports Editing running AAM ads
  orderCount?: number;
  chats?: ChatMessage[];
  lang: 'bn' | 'en';
}

const PRESET_MANGO_IMAGES = [
  'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1534531173927-aeb928d54385?auto=format&fit=crop&w=400&q=80',
  'https://images.unsplash.com/photo-1591073113125-e46713c829ed?auto=format&fit=crop&w=400&q=80'
];

export default function FarmerDashboard({
  products,
  onNavigate,
  onLogout,
  onAddProduct,
  onUpdateProduct,
  orderCount = 5,
  chats = [],
  lang,
}: FarmerDashboardProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [isMsgOpen, setIsMsgOpen] = useState(false);

  // Creation State
  const [newMango, setNewMango] = useState({
    name: '',
    price: '',
    unit: 'কেজি',
    description: '',
    isPreOrder: false,
    harvestDate: '',
    minOrderQty: '5',
    imageIndex: 0,
    customFileMock: false,
  });

  // Editing State
  const [editingProduct, setEditingProduct] = useState<MangoProduct | null>(null);
  const [editForm, setEditForm] = useState({
    name: '',
    price: '',
    unit: 'কেজি',
    description: '',
    isPreOrder: false,
    harvestDate: '',
    minOrderQty: '5',
  });

  // Farmers Chat Reply State
  const [activeChat, setActiveChat] = useState<ChatMessage | null>(null);
  const [chatReplies, setChatReplies] = useState<Record<string, { sender: 'me' | 'them'; text: string; time: string }[]>>({
    rahman_chat: [
      { sender: 'them', text: 'আসসালামু আলাইকুম, ভাই। আমগুলো কবে বুকিং করতে পারব?', time: '১০:৩০' },
      { sender: 'me', text: 'ওয়ালাইকুম আসসালাম। ল্যাংড়া আর হিমসাগর আম পরের সপ্তাহ থেকে হারভেস্ট হবে!', time: '১০:৩২' },
    ],
  });
  const [replyText, setReplyText] = useState('');

  const handleAddMangoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMango.name || !newMango.price) return;

    const added: MangoProduct = {
      id: `custom_${Date.now()}`,
      name: newMango.name,
      price: parseFloat(newMango.price),
      unit: newMango.unit,
      image: PRESET_MANGO_IMAGES[newMango.imageIndex],
      rating: 5.0,
      verified: true,
      farmerName: 'আব্দুর রহমান',
      farmerImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyVRNOF2Ch5G_V0pgSB2SWpNqKir60ue_UOJf7aSNvsJXh_EzCTUpDQA9YEkvU0HeyWHrKxSi2ukEzbHfRiAGXwQAnVCDgmIBgvqH6j1RCzo-zzCjx-fZGO1QYgOnLW4Mgu45kuZkapi_d--8PhwMxm_SS9T2PUHJPoPNSu-ti-9oYA3H-VWlwilyfeUs23L2DaGLl0iUQc4_tx2ysqoFckhJiJB5YltrdWRVMNdS7qdZXIXUfkI7U4oBEcI71_cjoSfGFXYf_j68',
      farmerLocation: 'রাজশাহী',
      description: newMango.description || 'বাগানের ১০০% খাঁটি আম।',
      tag: newMango.isPreOrder ? (lang === 'bn' ? 'প্রি-অর্ডার' : 'Pre-order') : (lang === 'bn' ? 'তাজা আম' : 'Fresh'),
      tagEn: newMango.isPreOrder ? 'Pre-order' : 'Fresh'
    };

    onAddProduct(added);
    setShowAddModal(false);
    setNewMango({
      name: '',
      price: '',
      unit: 'কেজি',
      description: '',
      isPreOrder: false,
      harvestDate: '',
      minOrderQty: '5',
      imageIndex: 0,
      customFileMock: false,
    });
    alert(lang === 'bn' ? 'নতুন আমের লট সফলভাবে বাগান তালিকায় যোগ করা হয়েছে!' : 'New mango lot successfully listed to bazzar catalog!');
  };

  const handleEditClick = (p: MangoProduct) => {
    setEditingProduct(p);
    const isPre = p.tag === 'প্রি-অর্ডার' || p.tagEn === 'Pre-order';
    setEditForm({
      name: p.name,
      price: p.price.toString(),
      unit: p.unit,
      description: p.description || '',
      isPreOrder: isPre,
      harvestDate: isPre ? '২০২৬-০৬-১৫' : '',
      minOrderQty: '5',
    });
    setShowEditModal(true);
  };

  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editForm.name || !editForm.price) return;

    const updated: MangoProduct = {
      ...editingProduct,
      name: editForm.name,
      price: parseFloat(editForm.price),
      unit: editForm.unit,
      description: editForm.description,
      tag: editForm.isPreOrder ? (lang === 'bn' ? 'প্রি-অর্ডার' : 'Pre-order') : (lang === 'bn' ? 'তাজা আম' : 'Fresh'),
      tagEn: editForm.isPreOrder ? 'Pre-order' : 'Fresh'
    };

    onUpdateProduct(updated);
    setShowEditModal(false);
    setEditingProduct(null);
    alert(lang === 'bn' ? 'আমের বিজ্ঞাপন সফলভাবে আপডেট করা হয়েছে!' : 'Mango listing updated successfully!');
  };

  const handleSendFarmerReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !replyText.trim()) return;

    const currentMsgs = chatReplies[activeChat.id] || [];
    setChatReplies({
      ...chatReplies,
      [activeChat.id]: [
        ...currentMsgs,
        { sender: 'me', text: replyText, time: 'এখন' }
      ]
    });
    setReplyText('');
  };

  return (
    <div id="screen-farmer_dashboard" className="screen-view min-h-screen bg-surface pb-32 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 sticky top-0 z-50 flex justify-between items-center px-margin-mobile w-full shadow-2xs">
        <div className="flex items-center gap-2">
          <img
            id="seller-header-logo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDJVSJS20H1ELlIeBJB3HjnsJrQd5efYCSqp2bf9LtYyz6OEdwjEulviGXPvWtHVvQR1Ple4l2vU74fMeQ5soUAjpQxrPyGv9zdFU_p1udoPQmicxdV27VkCtrLbXcmKHjruO1DJ7NbeiFu_cKefMSzVej3phc0wBve0dFZDJ5HBI4tVGAAQ5aEMCzY7-6voggLwQ_gPcZVeiB6zgwkgD8KJx8JIiIBjRCV6jjizrS_BURFWLiaHlAaWNi9DAJIpNlfz2O9G4CyYs"
            alt="Logo"
            className="w-7 h-7 object-contain"
          />
          <span id="seller-header-title" className="font-title-lg text-primary font-bold">
            {lang === 'bn' ? 'ই-আম বাজার কৃষক ' : 'e-Mango Bazaar Farmer'}
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant active:scale-95 transition-all text-primary"
            onClick={() => alert(lang === 'bn' ? 'কোন নতুন নোটিফিকেশন পাওয়া যায়নি' : 'No new grower alerts at this moment')}
          >
            <Bell size={20} />
          </button>
          <button
            className="p-2 rounded-full hover:bg-surface-container text-on-surface-variant active:scale-95 transition-all text-error"
            onClick={onLogout}
            title={lang === 'bn' ? 'লগআউট' : 'Log out'}
          >
            <LogOut size={20} />
          </button>
        </div>
      </header>

      <main className="max-w-sm mx-auto px-margin-mobile pt-4 space-y-5">
        {/* Welcome Board */}
        <section className="flex justify-between items-center bg-white p-4 rounded-2xl border border-surface-container-high/60 shadow-3xs" id="seller-welcome-profile">
          <div>
            <span className="text-[10px] font-bold text-secondary uppercase tracking-wider">
              {lang === 'bn' ? 'রাজশাহী অঞ্চল' : 'Rajshahi Orchard Belt'}
            </span>
            <h1 className="font-bold text-sm text-on-surface leading-tight mt-1">
              {lang === 'bn' ? 'আব্দুর রহমান' : 'Abdur Rahman'}
            </h1>
            <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
              {lang === 'bn' ? '১০০% ভেরিফাইড আম চাষি' : 'Grower ID: #EAM-5532'}
            </p>
          </div>
          <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-primary-container bg-surface-container shadow-2xs">
            <img
              alt="Farmer Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyVRNOF2Ch5G_V0pgSB2SWpNqKir60ue_UOJf7aSNvsJXh_EzCTUpDQA9YEkvU0HeyWHrKxSi2ukEzbHfRiAGXwQAnVCDgmIBgvqH6j1RCzo-zzCjx-fZGO1QYgOnLW4Mgu45kuZkapi_d--8PhwMxm_SS9T2PUHJPoPNSu-ti-9oYA3H-VWlwilyfeUs23L2DaGLl0iUQc4_tx2ysqoFckhJiJB5YltrdWRVMNdS7qdZXIXUfkI7U4oBEcI71_cjoSfGFXYf_j68"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        {/* Dynamic add Variety Form Trigger banner */}
        <section id="seller-cta-section">
          <button
            className="w-full bg-primary-container text-white font-bold text-xs py-3.5 rounded-full flex items-center justify-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer hover:brightness-105"
            onClick={() => setShowAddModal(true)}
          >
            <PlusCircle size={16} />
            <span>{lang === 'bn' ? 'নতুন আমের জাত ও প্রি-অর্ডার যোগ করুন' : 'List New Mango / Pre-order Lot'}</span>
          </button>
        </section>

        {/* Dashboard Overview Cards */}
        <section className="grid grid-cols-2 gap-3" id="seller-overview-boxes">
          <div
            className="bg-white p-4 rounded-2xl border border-outline-variant/15 shadow-3xs flex flex-col justify-between cursor-pointer hover:bg-surface-container/20 transition-all active:scale-[0.98]"
            onClick={() => onNavigate('order_tracking_farmer')}
          >
            <div className="flex justify-between items-start">
              <Calendar size={22} className="text-primary" />
              <ArrowUpRight size={14} className="text-on-surface-variant" />
            </div>
            <div className="mt-4">
              <p className="text-[10px] text-on-surface-variant font-bold">
                {lang === 'bn' ? 'আজকের অর্ডার' : 'New Today'}
              </p>
              <p className="text-lg font-extrabold text-on-surface mt-1">{orderCount}{lang === 'bn' ? 'টি' : ' units'}</p>
            </div>
          </div>
          <div className="bg-white p-4 rounded-2xl border border-outline-variant/15 shadow-3xs flex flex-col justify-between">
            <DollarSign size={22} className="text-secondary" />
            <div className="mt-4">
              <p className="text-[10px] text-on-surface-variant font-bold">
                {lang === 'bn' ? 'মোট বিক্রি' : 'Sales Volume'}
              </p>
              <p className="text-lg font-extrabold text-on-surface mt-1">৳১৫,৫০০</p>
            </div>
          </div>
        </section>

        {/* Varieties Listed */}
        <section className="space-y-3.5" id="seller-products-performance">
          <div className="flex justify-between items-center px-1">
            <h2 className="font-bold text-xs text-on-surface">
              {lang === 'bn' ? 'আমার সচল আমের বিজ্ঞাপনসমূহ' : 'My Active Marketplace Ads'}
            </h2>
            <span className="text-[10px] text-primary font-bold">
              {lang === 'bn' ? 'সম্পাদনা করুন' : 'Tap to Edit'}
            </span>
          </div>
          
          <div className="space-y-3">
            {/* Display and edit products */}
            {products.map((p) => {
              const displayTitle = lang === 'en' ? (p.nameEn || p.name) : p.name;
              const isAddedText = p.id.startsWith('custom_') 
                ? (lang === 'bn' ? 'নিউ লট' : 'Farmer Added') 
                : (p.tag || (lang === 'bn' ? 'অগ্রিম বিজ্ঞাপন' : 'Featured'));
              
              return (
                <div key={p.id} className="bg-white p-3.5 rounded-2xl border border-outline-variant/20 shadow-3xs flex gap-3 items-center border-l-4 border-primary-container hover:shadow-sm">
                  <img className="w-12 h-12 rounded-lg object-cover bg-surface-container-low flex-shrink-0" alt={displayTitle} src={p.image} referrerPolicy="no-referrer" />
                  <div className="flex-grow min-w-0">
                    <p className="font-bold text-xs text-on-surface truncate">{displayTitle}</p>
                    <p className="text-[10px] text-on-surface-variant font-medium mt-0.5">
                      {lang === 'bn' ? 'পরিবেশ বান্ধব শতভাগ অর্গানিক' : '100% Organically Fertilized'}
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-1 flex-shrink-0">
                    <p className="text-primary font-bold text-xs">৳{p.price}/{lang === 'en' ? (p.unitEn || 'kg') : p.unit}</p>
                    <div className="flex gap-1 items-center">
                      <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded-md text-[8px] font-bold">
                        {isAddedText}
                      </span>
                      <button 
                        onClick={() => handleEditClick(p)}
                        className="bg-secondary/10 hover:bg-secondary/20 text-secondary p-1 rounded-md active:scale-90 transition-all cursor-pointer"
                        title={lang === 'bn' ? 'আমের রেট পরিবর্তন করুন' : 'Edit Lot Information'}
                      >
                        <Edit3 size={11} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Ratings Review section */}
        <section className="space-y-3.5 pb-8" id="seller-customer-reviews">
          <h2 className="font-bold text-xs text-on-surface px-1">
            {lang === 'bn' ? 'সাম্প্রতিক ক্রেতার রিভিউ' : 'Grower Feedback Rating'}
          </h2>
          <div className="bg-white p-4 rounded-2xl border border-outline-variant/20 shadow-3xs">
            <div className="flex gap-3 items-start">
              <div className="w-9 h-9 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0 text-secondary font-bold text-xs">
                তা
              </div>
              <div className="flex-grow min-w-0">
                <div className="flex justify-between items-center">
                  <h4 className="font-bold text-xs text-on-surface">
                    {lang === 'bn' ? 'তানভীর আহমেদ' : 'Tanveer Ahmed'}
                  </h4>
                  <div className="flex text-primary gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star key={s} size={10} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-[11px] text-on-surface-variant font-medium leading-relaxed italic mt-1 bg-surface-container-low p-2 rounded-lg border border-surface-container-high/40">
                  {lang === 'bn' 
                    ? '"আব্দুর রহমান ভাইয়ের আমগুলো খুব মিষ্টি এবং একদম সতেজ ছিল। সলিড প্যাকিং!"'
                    : '"Brother Abdur Rahman delivered rock-solid packed, super sweet, aromatic mangoes. Recommended!"'}
                </p>
                <p className="text-[8px] text-on-surface-variant/80 mt-1 uppercase tracking-wider font-extrabold">
                  {lang === 'bn' ? '২ ঘণ্টা আগে' : '2 hours ago'}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Shared bottom navigation bar */}
      <nav className="fixed bottom-3 left-4 right-4 z-50 flex justify-around items-center h-[62px] bg-[#0E1F12] border border-[#2E5E36]/30 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-3 max-w-sm mx-auto" id="seller-bottom-nav">
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => { setIsMsgOpen(false); onNavigate('farmer_dashboard'); }}
        >
          <div className="px-5 py-1.5 rounded-full bg-[#1b6d24]/40 text-[#A3E635] flex items-center justify-center shadow-inner">
            <Home size={18} strokeWidth={2.5} />
          </div>
          <span className="text-[9px] font-extrabold text-[#A3E635]">{lang === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => { setIsMsgOpen(false); onNavigate('order_tracking_farmer'); }}
        >
          <div className="px-5 py-1.5 rounded-full bg-transparent text-slate-400 hover:text-white flex items-center justify-center">
            <Sprout size={18} />
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'আম ট্র্যাকিং' : 'Shipment'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => {
            setIsMsgOpen(true);
            if (chats.length > 0) {
              setActiveChat(chats[0]);
            }
          }}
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
          onClick={() => {
            alert(lang === 'bn' 
              ? 'আব্দুর রহমান - ভেরিফাইড রাজশাহী চাষি  প্রোফাইল সচল আছে!' 
              : 'Abdur Rahman - Verified Rajshahi Orchard Profile is active/approved!');
          }}
        >
          <div className="flex items-center justify-center mb-1">
            <div className="w-6 h-6 rounded-full bg-[#1b6d24] text-white flex items-center justify-center text-[10px] font-black border border-[#2E5E36]">
              {lang === 'bn' ? 'আর' : 'AR'}
            </div>
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'প্রোফাইল' : 'Profile'}</span>
        </button>
      </nav>

      {/* LIST NEW MANGO MODAL FORM DIALOG */}
      {showAddModal && (
        <div id="seller-add-mango-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-2xl animate-fade-in border border-surface-container-high h-[85vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 border-b border-surface-container pb-2">
              <h3 className="font-bold text-xs text-primary flex items-center gap-1.5">
                <PlusCircle size={16} />
                <span>{lang === 'bn' ? 'নতুন আম ও প্রি-অর্ডার লট যোগ করুন' : 'Add New Mango Ad Lot'}</span>
              </h3>
              <button 
                className="hover:bg-surface-container p-1 rounded-full text-on-surface-variant cursor-pointer flex items-center justify-center" 
                onClick={() => setShowAddModal(false)}
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleAddMangoSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                  {lang === 'bn' ? 'আমের জাতের নাম' : 'Mango Variety Name'}
                </label>
                <input
                  required
                  placeholder={lang === 'bn' ? 'যেমন: আম্রপালি প্রিমিয়াম লট' : 'e.g. Amrapali Premium Lot'}
                  className="w-full h-11 px-3.5 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-primary text-on-surface"
                  type="text"
                  value={newMango.name}
                  onChange={e => setNewMango({ ...newMango, name: e.target.value })}
                />
              </div>

              {/* MOCK IMAGE SELECTED WORKFLOW FOR REQUEST #10 */}
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant mb-1.5 block">
                  {lang === 'bn' ? 'আমের ছবি আপলোড করুন' : 'Upload Mango Lot Images'}
                </label>
                <div 
                  className="border-2 border-dashed border-outline-variant/70 rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-all bg-surface-container-lowest"
                  onClick={() => setNewMango({ ...newMango, customFileMock: true })}
                >
                  {newMango.customFileMock ? (
                    <div className="flex items-center gap-2 text-secondary font-bold text-[10px]">
                      <ClipboardCheck size={14} />
                      <span>{lang === 'bn' ? 'আসল ছবি আপলোড সম্পন্ন!' : 'Real custom_lot.png loaded!'}</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-on-surface-variant">
                      <Image size={24} className="text-outline-variant" />
                      <span className="text-[10px] font-bold">{lang === 'bn' ? 'ক্যামেরা/ফাইল থেকে ছবি নির্বাচন করুন' : 'Click to select from storage'}</span>
                    </div>
                  )}
                </div>

                <div className="mt-2.5">
                  <span className="text-[9px] text-on-surface-variant font-bold block mb-1.5">
                    {lang === 'bn' ? 'অথবা প্রি-সেট বাগানের সচল ছবি বাছুন:' : 'Or choose standard premium preset camera photo:'}
                  </span>
                  <div className="grid grid-cols-4 gap-2">
                    {PRESET_MANGO_IMAGES.map((img, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() => setNewMango({ ...newMango, imageIndex: idx })}
                        className={`aspect-square rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${newMango.imageIndex === idx ? 'border-primary scale-[1.03]' : 'border-transparent'}`}
                      >
                        <img className="w-full h-full object-cover" src={img} alt="Preset selector" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                    {lang === 'bn' ? 'মূল্য (টাকা)' : 'Price per unit (৳)'}
                  </label>
                  <input
                    required
                    placeholder="যেমন: ১২০"
                    className="w-full h-11 px-3.5 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-primary text-on-surface"
                    type="number"
                    value={newMango.price}
                    onChange={e => setNewMango({ ...newMango, price: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                    {lang === 'bn' ? 'পরিমাপ একক' : 'Weighing Unit'}
                  </label>
                  <select
                    className="w-full h-11 px-3 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-primary text-on-surface"
                    value={newMango.unit}
                    onChange={e => setNewMango({ ...newMango, unit: e.target.value })}
                  >
                    <option value="কেজি">{lang === 'bn' ? 'কেজি (Kg)' : 'Kg'}</option>
                    <option value="মণ">{lang === 'bn' ? 'মণ (Mond)' : 'Mond'}</option>
                  </select>
                </div>
              </div>

              {/* PRE-ORDER FORMAT OPTION WORKFLOW FOR REQUEST #10 */}
              <div className="bg-secondary/5 border border-secondary/15 p-3 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-secondary flex items-center gap-1">
                    <Sparkles size={12} />
                    {lang === 'bn' ? 'এই জাতের জন্য প্রি-অর্ডার ফর্ম্যাট চালু করুন?' : 'Enable Pre-ordering Format?'}
                  </span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-secondary accent-secondary cursor-pointer"
                    checked={newMango.isPreOrder}
                    onChange={(e) => setNewMango({ ...newMango, isPreOrder: e.target.checked })}
                  />
                </div>

                {newMango.isPreOrder && (
                  <div className="grid grid-cols-2 gap-2 animate-fade-in">
                    <div>
                      <span className="text-[9px] font-bold text-on-surface-variant mb-1 block">
                        {lang === 'bn' ? 'আনুমানিক বাগান কাটা শুরুর তারিখ' : 'Est. Harvest Date'}
                      </span>
                      <input
                        type="date"
                        required
                        className="w-full h-9 bg-white px-2 border border-outline-variant/50 rounded-lg text-[10px] text-on-surface focus:ring-1 focus:ring-secondary outline-none font-bold"
                        value={newMango.harvestDate}
                        onChange={(e) => setNewMango({ ...newMango, harvestDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-on-surface-variant mb-1 block">
                        {lang === 'bn' ? 'সর্বনিম্ন প্রি-অর্ডার সাইজ (কেজি)' : 'Min Pre-order (kg)'}
                      </span>
                      <input
                        type="number"
                        className="w-full h-9 bg-white px-2 border border-outline-variant/50 rounded-lg text-[10px] text-on-surface focus:ring-1 focus:ring-secondary outline-none font-bold"
                        value={newMango.minOrderQty}
                        onChange={(e) => setNewMango({ ...newMango, minOrderQty: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                  {lang === 'bn' ? 'আমের সংক্ষিপ্ত বিবরণ' : 'Description Box'}
                </label>
                <textarea
                  placeholder={lang === 'bn' ? 'বাগানের শতভাগ কেমিক্যালমুক্ত ও মিষ্টি আম।' : '100% natural, pesticide-free fresh orchard sweet lot ready for dispatch.'}
                  rows={2}
                  className="w-full p-3 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-primary text-on-surface"
                  value={newMango.description}
                  onChange={e => setNewMango({ ...newMango, description: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-primary text-white rounded-full font-bold text-xs shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <Plus size={14} />
                <span>{lang === 'bn' ? 'লিস্ট ও প্রি-অর্ডার অ্যাক্টিভ করুন' : 'Confirm Listing and Active Ads'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* EDIT RUNNING MANGO AD MODAL FOR REQUEST #15 */}
      {showEditModal && editingProduct && (
        <div id="seller-edit-mango-modal" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 shadow-2xl animate-fade-in border border-surface-container-high h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4 border-b border-surface-container pb-2">
              <h3 className="font-bold text-xs text-secondary flex items-center gap-1.5">
                <Edit3 size={15} />
                <span>{lang === 'bn' ? 'চলমান আমের বিজ্ঞাপন এডিট করুন' : 'Edit Running Mango Ad'}</span>
              </h3>
              <button 
                className="hover:bg-surface-container p-1 rounded-full text-on-surface-variant cursor-pointer flex items-center justify-center" 
                onClick={() => { setShowEditModal(false); setEditingProduct(null); }}
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleEditSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                  {lang === 'bn' ? 'আমের নাম' : 'Variety Name'}
                </label>
                <input
                  required
                  className="w-full h-11 px-3.5 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-secondary text-on-surface"
                  type="text"
                  value={editForm.name}
                  onChange={e => setEditForm({ ...editForm, name: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                    {lang === 'bn' ? 'মূল্য (টাকা)' : 'Price (৳)'}
                  </label>
                  <input
                    required
                    className="w-full h-11 px-3.5 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-secondary text-on-surface"
                    type="number"
                    value={editForm.price}
                    onChange={e => setEditForm({ ...editForm, price: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                    {lang === 'bn' ? 'পরিমাপ একক' : 'Selling unit'}
                  </label>
                  <select
                    className="w-full h-11 px-3 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-secondary text-on-surface"
                    value={editForm.unit}
                    onChange={e => setEditForm({ ...editForm, unit: e.target.value })}
                  >
                    <option value="কেজি">{lang === 'bn' ? 'কেজি (Kg)' : 'kg'}</option>
                    <option value="মণ">{lang === 'bn' ? 'মণ (Mond)' : 'Mond'}</option>
                  </select>
                </div>
              </div>

              {/* Edit Pre-order settings */}
              <div className="bg-secondary/5 border border-secondary/15 p-3 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-secondary flex items-center gap-1">
                    <Sparkles size={12} />
                    {lang === 'bn' ? 'অগ্রিম প্রি-অর্ডার ফরমেট চালু করুন?' : 'Enable Pre-order settings?'}
                  </span>
                  <input
                    type="checkbox"
                    className="w-4 h-4 text-secondary accent-secondary cursor-pointer"
                    checked={editForm.isPreOrder}
                    onChange={(e) => setEditForm({ ...editForm, isPreOrder: e.target.checked })}
                  />
                </div>

                {editForm.isPreOrder && (
                  <div className="grid grid-cols-2 gap-2 animate-fade-in">
                    <div>
                      <span className="text-[9px] font-bold text-on-surface-variant mb-1 block">
                        {lang === 'bn' ? 'আনুমানিক কাটার তারিখ' : 'Est. Harvest Date'}
                      </span>
                      <input
                        type="date"
                        className="w-full h-9 bg-white px-2 border border-outline-variant/50 rounded-lg text-[10px] text-on-surface focus:ring-1 focus:ring-secondary outline-none font-bold"
                        value={editForm.harvestDate}
                        onChange={(e) => setEditForm({ ...editForm, harvestDate: e.target.value })}
                      />
                    </div>
                    <div>
                      <span className="text-[9px] font-bold text-on-surface-variant mb-1 block">
                        {lang === 'bn' ? 'সর্বনিম্ন বুকিং (কেজি)' : 'Min Pre-order (kg)'}
                      </span>
                      <input
                        type="number"
                        className="w-full h-9 bg-white px-2 border border-outline-variant/50 rounded-lg text-[10px] text-on-surface focus:ring-1 focus:ring-secondary outline-none font-bold"
                        value={editForm.minOrderQty}
                        onChange={(e) => setEditForm({ ...editForm, minOrderQty: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[10px] font-bold text-on-surface-variant mb-1 block">
                  {lang === 'bn' ? 'িববরণ' : 'Description'}
                </label>
                <textarea
                  rows={2}
                  className="w-full p-3 border border-outline-variant/60 bg-surface-container-low rounded-xl outline-none text-xs font-semibold focus:ring-1 focus:ring-secondary text-on-surface"
                  value={editForm.description}
                  onChange={e => setEditForm({ ...editForm, description: e.target.value })}
                />
              </div>

              <button
                type="submit"
                className="w-full h-12 bg-secondary text-white rounded-full font-bold text-xs shadow-md hover:brightness-105 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-1"
              >
                <ClipboardCheck size={14} />
                <span>{lang === 'bn' ? 'বিজ্ঞাপন আপডেট সেভ করুন' : 'Save Changes & Update'}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* REAL FARMER CHAT DRAWER FOR REQUEST #18 */}
      {isMsgOpen && activeChat && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm h-[75vh] flex flex-col justify-between overflow-hidden shadow-2xl border border-surface-container-high">
            <header className="bg-white px-4 py-3 border-b flex justify-between items-center z-10 shadow-3xs">
              <div className="flex items-center gap-3">
                <img className="w-9 h-9 rounded-full object-cover border" src={activeChat.senderImage} alt={activeChat.senderName} />
                <div>
                  <h3 className="font-bold text-xs text-on-surface">{activeChat.senderName}</h3>
                  <span className="text-[9px] text-secondary font-bold">
                    {lang === 'bn' ? 'ভেরিফাইড কাস্টমার বায়ার' : 'Verified e-Mango Buyer'}
                  </span>
                </div>
              </div>
              <button 
                className="hover:bg-surface-container p-1 rounded-full text-on-surface-variant cursor-pointer" 
                onClick={() => setIsMsgOpen(false)}
              >
                <X size={18} />
              </button>
            </header>

            <div className="flex-grow overflow-y-auto p-4 bg-surface-container-low/20 space-y-3 flex flex-col">
              {(chatReplies[activeChat.id] || chats.slice(0,1).map(c=>({ sender: 'them', text: c.lastMessage, time: c.time }))).map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[80%] p-3 rounded-2xl text-xs font-semibold ${
                    msg.sender === 'me'
                      ? 'bg-primary text-white self-end rounded-tr-none'
                      : 'bg-white border text-on-surface self-start rounded-tl-none'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span className="text-[8px] opacity-70 block text-right mt-1">{msg.time}</span>
                </div>
              ))}
            </div>

            <form onSubmit={handleSendFarmerReply} className="border-t p-3 bg-white flex gap-2">
              <input
                className="flex-grow bg-surface-container-low rounded-full py-2 px-4 text-xs font-bold outline-none border border-outline-variant/30 text-on-surface"
                placeholder={lang === 'bn' ? 'ক্রেতার কাছে উত্তর পাঠান...' : 'Type reply message...'}
                value={replyText}
                onChange={e => setReplyText(e.target.value)}
                required
              />
              <button type="submit" className="bg-primary text-white w-9 h-9 rounded-full flex items-center justify-center hover:brightness-105 active:scale-95 transition-all">
                <ArrowUpRight size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
