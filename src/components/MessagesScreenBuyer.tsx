import React, { useState } from 'react';
import { ChatMessage, ScreenId } from '../types';
import { Search, ShoppingCart, MessageSquare, Home, User, Send, Edit, X, Check, ShoppingBag } from 'lucide-react';

interface MessagesScreenBuyerProps {
  chats: ChatMessage[];
  onNavigate: (screen: ScreenId) => void;
  cartCount: number;
  lang: 'bn' | 'en';
}

export default function MessagesScreenBuyer({ chats, onNavigate, cartCount, lang }: MessagesScreenBuyerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeChat, setActiveChat] = useState<ChatMessage | null>(null);
  const [messagesList, setMessagesList] = useState<Record<string, { sender: 'me' | 'them'; text: string; time: string }[]>>({
    rahman_chat: [
      { sender: 'them', text: 'আসসালামু আলাইকুম, ভাই।', time: '১০:৩০' },
      { sender: 'me', text: 'ওয়ালাইকুম আসসালাম। আমার আমের কি আপডেট?', time: '১০:৩২' },
      { sender: 'them', text: 'আপনার আম কুরিয়ারে পাঠানো হয়েছে। ট্র্যাকিং আইডি চেক করুন।', time: '১২:৪৫' },
    ],
    rofiq_chat: [
      { sender: 'them', text: 'আমগুলো এখন একদম তাজা আছে। অর্ডার করার জন্য ধন্যবাদ।', time: 'গতকাল' },
    ],
  });
  const [replyText, setReplyText] = useState('');

  const filteredChats = chats.filter((c) =>
    c.senderName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeChat || !replyText.trim()) return;

    const chatId = activeChat.id;
    const currentMsgs = messagesList[chatId] || [];
    const newMsgs = [
      ...currentMsgs,
      { sender: 'me', text: replyText, time: 'এখন' },
    ];

    setMessagesList({
      ...messagesList,
      [chatId]: newMsgs,
    });
    setReplyText('');
  };

  return (
    <div id="screen-messages_screen_buyer" className="screen-view min-h-screen bg-surface pb-32 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 sticky top-0 z-50 flex justify-between items-center px-margin-mobile w-full shadow-2xs">
        <h1 id="messages-header-title" className="font-title-lg text-title-lg text-primary font-bold">
          {lang === 'bn' ? 'মেসেজ কমার্স' : 'Chat Commerce'}
        </h1>
        <button
          className="text-primary active:scale-95 duration-200 relative p-2 rounded-full hover:bg-surface-container-low cursor-pointer flex items-center justify-center"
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

      <main className="max-w-sm mx-auto pt-4">
        {/* Search Bar */}
        <div className="px-margin-mobile mb-4" id="messages-search-wrapper">
          <div className="relative flex items-center shadow-3xs">
            <Search className="absolute left-4 text-on-surface-variant w-4 h-4" />
            <input
              id="chat-search-input"
              className="w-full bg-white border border-outline-variant/60 rounded-xl py-3 pl-11 pr-4 focus:ring-2 focus:ring-primary/25 outline-none text-xs font-medium placeholder-on-surface-variant/70 text-on-surface"
              placeholder={lang === 'bn' ? 'চাষী বা খামারি খুঁজুন...' : 'Search farmers & growers...'}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Chat List */}
        <div className="space-y-px bg-surface-container/30 border-y border-surface-container-high" id="messages-list-wrapper">
          {filteredChats.map((chat) => (
            <button
              key={chat.id}
              className="w-full flex items-center gap-3 px-margin-mobile py-4 bg-white hover:bg-surface-container-low/50 transition-all duration-150 text-left cursor-pointer border-b last:border-b-0"
              onClick={() => setActiveChat(chat)}
            >
              <div className="relative flex-shrink-0">
                <img
                  className="w-12 h-12 rounded-full object-cover border shadow-2xs"
                  src={chat.senderImage}
                  alt={chat.senderName}
                  referrerPolicy="no-referrer"
                />
                {chat.online && (
                  <span className="absolute bottom-0 right-0 w-3 h-3 bg-secondary border-2 border-white rounded-full"></span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-1">
                  <h2 className="font-bold text-xs text-on-surface truncate pr-2">{chat.senderName}</h2>
                  <span className="text-[10px] text-primary-semibold bg-primary/5 px-2 py-0.5 rounded-full font-bold">{chat.time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-[11px] text-on-surface-variant truncate pr-4 font-medium">
                    {messagesList[chat.id]?.slice(-1)[0]?.text || chat.lastMessage}
                  </p>
                  {chat.unreadCount && chat.unreadCount > 0 && (
                    <span className="bg-primary text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0 border border-white">
                      {chat.unreadCount}
                    </span>
                  )}
                </div>
              </div>
            </button>
          ))}
        </div>
      </main>

      {/* Shared bottom navigation bar */}
      <nav className="fixed bottom-3 left-4 right-4 z-50 flex justify-around items-center h-[62px] bg-[#0E1F12] border border-[#2E5E36]/30 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-3 max-w-sm mx-auto" id="messages-bottom-nav">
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
          <div className="px-5 py-1.5 rounded-full bg-[#1b6d24]/40 text-[#A3E635] flex items-center justify-center shadow-inner relative">
            <MessageSquare size={18} strokeWidth={2.5} />
            <span className="absolute -top-1 right-2 bg-[#2196F3] text-white font-extrabold rounded-full w-4 h-4 text-[9px] flex items-center justify-center border border-[#0E1F12] shadow-xs">
              2
            </span>
          </div>
          <span className="text-[9px] font-extrabold text-[#A3E635]">{lang === 'bn' ? 'মেসেজ' : 'Messages'}</span>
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

      {/* Floating Action compose Button */}
      <button
        id="messages-new-chat-btn"
        className="fixed bottom-20 right-4 w-12 h-12 bg-primary text-white rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-all z-40 cursor-pointer text-white"
        onClick={() => alert(lang === 'bn' ? 'নতুন খামারিদের সাথে চ্যাট করতে হোম পেইজে যান' : 'To chat with new farmers, visit their bazzar profiles from home!')}
      >
        <Edit size={18} />
      </button>

      {/* Active Conversation Detail Modal Overlay */}
      {activeChat && (
        <div id="messages-chat-dialog" className="fixed inset-0 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-sm h-[75vh] flex flex-col overflow-hidden shadow-2xl animate-fade-in border border-surface-container-high">
            {/* Modal Header */}
            <header className="bg-white px-4 py-3 border-b flex justify-between items-center z-10 shadow-3xs">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img className="w-9 h-9 rounded-full object-cover border" src={activeChat.senderImage} alt={activeChat.senderName} referrerPolicy="no-referrer" />
                  {activeChat.online && <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-secondary border border-white rounded-full"></span>}
                </div>
                <div>
                  <h3 className="font-bold text-xs text-on-surface">{activeChat.senderName}</h3>
                  <p className="text-[9px] text-[#2E7D32] font-bold">
                    {lang === 'bn' ? 'ভেরিফাইড খামারি (রাজশাহী)' : 'Verified grower (Rajshahi zone)'}
                  </p>
                </div>
              </div>
              <button 
                className="hover:bg-surface-container p-1 rounded-full cursor-pointer flex items-center justify-center text-on-surface-variant" 
                onClick={() => setActiveChat(null)}
              >
                <X size={18} />
              </button>
            </header>

            {/* Messages Body */}
            <div className="flex-grow overflow-y-auto p-4 bg-surface-container-low/20 space-y-3.5 flex flex-col">
              {(messagesList[activeChat.id] || []).map((msg, index) => (
                <div
                  key={index}
                  className={`max-w-[80%] p-3 rounded-2xl text-xs font-semibold ${
                    msg.sender === 'me'
                      ? 'bg-primary text-white self-end rounded-tr-none shadow-3xs'
                      : 'bg-white border text-on-surface self-start rounded-tl-none shadow-3xs'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  <p className={`text-[8px] text-[10px] text-right mt-1.5 ${msg.sender === 'me' ? 'text-white/70' : 'text-on-surface-variant/70'}`}>{msg.time}</p>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form onSubmit={handleSendReply} className="border-t border-outline-variant/50 p-3 bg-white flex gap-2 items-center">
              <input
                className="flex-grow bg-surface-container-low rounded-full py-2.5 px-4 text-xs font-semibold focus:ring-1 focus:ring-primary outline-none border border-outline-variant/30 text-on-surface"
                placeholder={lang === 'bn' ? 'বার্তা লিখুন...' : 'Type message here...'}
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                required
              />
              <button type="submit" className="bg-primary text-white w-9 h-9 rounded-full flex items-center justify-center cursor-pointer hover:brightness-105 active:scale-95 shadow-xs">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
