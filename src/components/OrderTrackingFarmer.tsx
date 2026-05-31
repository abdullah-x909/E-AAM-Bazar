import React from 'react';
import { OrderItem, ScreenId } from '../types';
import { ShoppingCart, Package, Truck, ArrowRight, Home, MessageSquare, LogOut, Info, Clock, CheckCircle2 } from 'lucide-react';

interface OrderTrackingFarmerProps {
  orders: OrderItem[];
  onUpdateOrderStatus: (id: string, newStatus: 'new' | 'packing' | 'shipped') => void;
  onNavigate: (screen: ScreenId) => void;
  onLogout: () => void;
  lang: 'bn' | 'en';
}

export default function OrderTrackingFarmer({
  orders,
  onUpdateOrderStatus,
  onNavigate,
  onLogout,
  lang,
}: OrderTrackingFarmerProps) {
  const newOrders = orders.filter((o) => o.status === 'new');
  const packingOrders = orders.filter((o) => o.status === 'packing');
  const shippedOrders = orders.filter((o) => o.status === 'shipped');

  return (
    <div id="screen-order_tracking_farmer" className="screen-view min-h-screen bg-surface pb-32 overflow-x-hidden">
      {/* Top AppBar */}
      <header className="bg-white border-b border-surface-container-high h-14 sticky top-0 z-50 flex justify-between items-center px-margin-mobile w-full shadow-2xs">
        <div className="flex items-center gap-2">
          <img
            id="tracking-logo"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCDJVSJS20H1ELlIeBJB3HjnsJrQd5efYCSqp2bf9LtYyz6OEdwjEulviGXPvWtHVvQR1Ple4l2vU74fMeQ5soUAjpQxrPyGv9zdFU_p1udoPQmicxdV27VkCtrLbXcmKHjruO1DJ7NbeiFu_cKefMSzVej3phc0wBve0dFZDJ5HBI4tVGAAQ5aEMCzY7-6voggLwQ_gPcZVeiB6zgwkgD8KJx8JIiIBjRCV6jjizrS_BURFWLiaHlAaWNi9DAJIpNlfz2O9G4CyYs"
            alt="Logo"
            className="w-8 h-8 object-contain rounded-lg"
          />
          <h1 id="tracking-header-title" className="font-title-lg text-primary font-bold">
            {lang === 'bn' ? 'অর্ডার ট্র্যাকার' : 'Shipment Tracker'}
          </h1>
        </div>
        <div className="flex items-center text-primary pr-1">
          <ShoppingCart size={20} />
        </div>
      </header>

      <main className="max-w-sm mx-auto px-margin-mobile pt-4 space-y-5">
        {/* Title and Stats Row */}
        <section className="bg-white p-4 rounded-2xl border border-surface-container-high/60 shadow-3xs" id="tracking-stats-head">
          <h2 className="font-bold text-xs text-on-surface uppercase tracking-wide mb-3">
            {lang === 'bn' ? 'আম বুকিং রেকর্ড' : 'Pre-order Records'}
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-primary/5 p-3 rounded-xl border border-primary/10 flex items-center gap-2.5">
              <Package size={20} className="text-primary" />
              <div>
                <p className="text-[9px] text-on-surface-variant font-bold leading-none">
                  {lang === 'bn' ? 'মোট বুকিং' : 'Total Bookings'}
                </p>
                <p className="font-extrabold text-sm text-primary mt-1">
                  {orders.length}{lang === 'bn' ? 'টি অর্ডার' : ' Orders'}
                </p>
              </div>
            </div>
            <div className="bg-secondary/5 p-3 rounded-xl border border-secondary/10 flex items-center gap-2.5">
              <Truck size={20} className="text-secondary" />
              <div>
                <p className="text-[9px] text-on-surface-variant font-bold leading-none">
                  {lang === 'bn' ? 'ডেলিভারি পথে' : 'Shipped'}
                </p>
                <p className="font-extrabold text-sm text-secondary mt-1">
                  {shippedOrders.length}{lang === 'bn' ? 'টি লট' : ' Lots'}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Column States (Stacked beautifully for mobile screens, side-by-side on desktop) */}
        <section className="space-y-4" id="tracking-kanban-board">
          {/* Column 1: New orders */}
          <div className="bg-white rounded-2xl p-4 border border-outline-variant/15 shadow-3xs" id="col-new-orders">
            <div className="flex justify-between items-center border-b border-surface-container-high pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-primary/15"></span>
                <h3 className="font-bold text-xs text-on-surface">
                  {lang === 'bn' ? `আগত নতুন বুকিং (${newOrders.length})` : `Incoming Bookings (${newOrders.length})`}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {newOrders.length === 0 ? (
                <div className="text-center py-4 text-on-surface-variant text-[11px] font-medium italic">
                  {lang === 'bn' ? 'কোন নতুন বুকিং মেলেনি' : 'No new booking lot requests.'}
                </div>
              ) : (
                newOrders.map((order) => (
                  <div key={order.id} className="bg-surface-container-low/40 p-3.5 rounded-xl border border-outline-variant/30 space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-[10px] font-extrabold text-[#74777F]">{order.id}</span>
                      <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[8px] font-bold">
                        {lang === 'bn' ? 'নতুন আম অর্ডার' : 'New Order'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-on-surface">{order.productName}</h4>
                      <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">
                        {lang === 'bn' ? `পরিমাণ: ${order.quantity}` : `Qty: ${order.quantity}`}
                      </p>
                      <p className="text-[10px] text-on-surface-variant mt-0.5 font-bold">
                        {lang === 'bn' ? `গ্রাহক: ${order.buyerName}` : `Buyer: ${order.buyerName}`}
                      </p>
                    </div>
                    <button
                      className="w-full h-10 bg-primary text-white rounded-full font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer hover:brightness-105 active:scale-95 transition-all"
                      onClick={() => onUpdateOrderStatus(order.id, 'packing')}
                    >
                      <span>{lang === 'bn' ? 'প্যাকেজিং শুরু করুন' : 'Start Packing'}</span>
                      <ArrowRight size={12} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 2: Packaging progressing */}
          <div className="bg-white rounded-2xl p-4 border border-outline-variant/15 shadow-3xs" id="col-packing">
            <div className="flex justify-between items-center border-b border-surface-container-high pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-warning ring-4 ring-warning/15"></span>
                <h3 className="font-bold text-xs text-on-surface">
                  {lang === 'bn' ? `প্যাকেজিং হচ্ছে (${packingOrders.length})` : `Processing & Packing (${packingOrders.length})`}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {packingOrders.length === 0 ? (
                <div className="text-center py-4 text-on-surface-variant text-[11px] font-medium italic">
                  {lang === 'bn' ? 'প্যাকিং কিউ খালি আছে' : 'Packing queue is empty'}
                </div>
              ) : (
                packingOrders.map((order) => (
                  <div key={order.id} className="bg-surface-container-low/40 p-3.5 rounded-xl border border-outline-variant/30 border-l-4 border-warning space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-[10px] font-extrabold text-[#74777F]">{order.id}</span>
                      <span className="text-[9px] font-bold text-warning animate-pulse">
                        {lang === 'bn' ? 'প্যাকিং চলছে' : 'Packing...'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-on-surface">{order.productName}</h4>
                      <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">
                        {lang === 'bn' ? `পরিমাণ: ${order.quantity}` : `Qty: ${order.quantity}`}
                      </p>
                      <p className="text-[10px] text-on-surface-variant mt-0.5 font-bold">
                        {lang === 'bn' ? `গ্রাহক: ${order.buyerName}` : `Buyer: ${order.buyerName}`}
                      </p>
                    </div>
                    <button
                      className="w-full h-10 border border-secondary text-secondary hover:bg-secondary/5 rounded-full font-bold text-[11px] flex items-center justify-center gap-1 cursor-pointer active:scale-95 transition-all"
                      onClick={() => onUpdateOrderStatus(order.id, 'shipped')}
                    >
                      <Truck size={12} />
                      <span>{lang === 'bn' ? 'কুরিয়ার এজেন্টে পাঠান' : 'Handover to Courier'}</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 3: Shipped list */}
          <div className="bg-white rounded-2xl p-4 border border-outline-variant/15 shadow-3xs" id="col-shipped">
            <div className="flex justify-between items-center border-b border-surface-container-high pb-2.5 mb-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-secondary/15"></span>
                <h3 className="font-bold text-xs text-on-surface">
                  {lang === 'bn' ? `কুরিয়ারে দেওয়া হয়েছে (${shippedOrders.length})` : `Dispatched via Courier (${shippedOrders.length})`}
                </h3>
              </div>
            </div>

            <div className="space-y-3">
              {shippedOrders.length === 0 ? (
                <div className="text-center py-4 text-on-surface-variant text-[11px] font-medium italic">
                  {lang === 'bn' ? 'শিপড তালিকা খালি আছে' : 'Shipped list empty'}
                </div>
              ) : (
                shippedOrders.map((order) => (
                  <div key={order.id} className="bg-surface-container-low/40 p-3.5 rounded-xl border border-outline-variant/30 space-y-2.5">
                    <div className="flex justify-between">
                      <span className="text-[10px] font-extrabold text-[#74777F]">{order.id}</span>
                      <span className="bg-secondary/10 text-secondary px-2 py-0.5 rounded text-[8px] font-bold">
                        {lang === 'bn' ? 'ডেলিভারি পথে' : 'Shipped'}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-bold text-xs text-on-surface">{order.productName}</h4>
                      <p className="text-[10px] text-on-surface-variant font-bold mt-0.5">
                        {lang === 'bn' ? `পরিমাণ: ${order.quantity}` : `Qty: ${order.quantity}`}
                      </p>
                      <p className="text-[10px] text-on-surface-variant mt-0.5 font-bold">
                        {lang === 'bn' ? `গ্রাহক: ${order.buyerName}` : `Buyer: ${order.buyerName}`}
                      </p>
                    </div>
                    <div className="bg-white/80 p-2 rounded-lg border border-secondary/10 space-y-1">
                      <p className="text-[9px] text-on-surface-variant leading-none flex items-center gap-1 font-bold">
                        <Truck size={10} className="text-secondary" />
                        <span>{lang === 'bn' ? `কুরিয়ার: ${order.courierName || 'এস এ পরিবহন'}` : `Courier: ${order.courierName || 'SA Paribahan'}`}</span>
                      </p>
                      <p className="text-[9px] text-[#A93226] leading-none flex items-center gap-1 font-extrabold mt-1">
                        <Info size={10} />
                        <span>{lang === 'bn' ? `ট্র্যাকিং নম্বর: ${order.trackingNumber || 'SAD-T-209'}` : `Waybill No: ${order.trackingNumber || 'SAD-T-209'}`}</span>
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Shared bottom navigation bar */}
      <nav className="fixed bottom-3 left-4 right-4 z-50 flex justify-around items-center h-[62px] bg-[#0E1F12] border border-[#2E5E36]/30 rounded-[28px] shadow-[0_8px_32px_rgba(0,0,0,0.5)] px-3 max-w-sm mx-auto" id="tracking-bottom-nav">
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('farmer_dashboard')}
        >
          <div className="px-5 py-1.5 rounded-full bg-transparent text-slate-400 hover:text-white flex items-center justify-center">
            <Home size={18} />
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'ড্যাশবোর্ড' : 'Dashboard'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => onNavigate('order_tracking_farmer')}
        >
          <div className="px-5 py-1.5 rounded-full bg-[#1b6d24]/40 text-[#A3E635] flex items-center justify-center shadow-inner">
            <Package size={18} strokeWidth={2.5} />
          </div>
          <span className="text-[9px] font-extrabold text-[#A3E635]">{lang === 'bn' ? 'আম ট্র্যাকিং' : 'Shipment'}</span>
        </button>
        <button
          className="flex flex-col items-center justify-center flex-1 py-1 cursor-pointer active:scale-95 duration-150 transition-all gap-0.5"
          onClick={() => alert(lang === 'bn' ? 'গ্রাহকের সাথে যোগাযোগ করতে ড্যাশবোর্ড মেসেজ ব্যবহার করুন' : 'Please use dashboard messages to reply customers')}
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
          onClick={() => alert(lang === 'bn' ? 'প্রোফাইল সচল আছে!' : 'Orchard profile is fully active!')}
        >
          <div className="flex items-center justify-center mb-1">
            <div className="w-6 h-6 rounded-full bg-[#1b6d24] text-white flex items-center justify-center text-[10px] font-black border border-[#2E5E36]">
              {lang === 'bn' ? 'আর' : 'AR'}
            </div>
          </div>
          <span className="text-[9px] font-bold text-slate-400">{lang === 'bn' ? 'প্রোফাইল' : 'Profile'}</span>
        </button>
      </nav>
    </div>
  );
}
