import React, { useState } from 'react';
import { ScreenId, MangoProduct, Farmer, ChatMessage, OrderItem, CartItem, Role } from './types';
import { INITIAL_PRODUCTS, INITIAL_FARMERS, INITIAL_CHATS, INITIAL_ORDERS } from './data';

// Import our modular screens
import SplashRoleSelection from './components/SplashRoleSelection';
import MobileVerificationOtp from './components/MobileVerificationOtp';
import NidVerification from './components/NidVerification';
import BuyerHomeScreen from './components/BuyerHomeScreen';
import ProductDetailsScreen from './components/ProductDetailsScreen';
import CartScreenBuyer from './components/CartScreenBuyer';
import MessagesScreenBuyer from './components/MessagesScreenBuyer';
import AccountScreenBuyer from './components/AccountScreenBuyer';
import FarmerDashboard from './components/FarmerDashboard';
import OrderTrackingFarmer from './components/OrderTrackingFarmer';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash_role_selection');
  const [role, setRole] = useState<Role>('none');
  const [products, setProducts] = useState<MangoProduct[]>(INITIAL_PRODUCTS);
  const [farmers] = useState<Farmer[]>(INITIAL_FARMERS);
  const [chats] = useState<ChatMessage[]>(INITIAL_CHATS);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<MangoProduct | null>(INITIAL_PRODUCTS[0]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [lang, setLang] = useState<'bn' | 'en'>('bn');

  // Navigation with history tracking
  const navigateTo = (screen: ScreenId) => {
    setHistory((prev) => [...prev, currentScreen]);
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    if (history.length > 0) {
      const prev = history[history.length - 1];
      setHistory((prevHistory) => prevHistory.slice(0, -1));
      setCurrentScreen(prev);
    } else {
      navigateTo('splash_role_selection');
    }
  };

  const handleRoleSelect = (selectedRole: 'buyer' | 'seller') => {
    setRole(selectedRole);
    if (selectedRole === 'buyer') {
      navigateTo('mobile_verification_otp');
    } else {
      navigateTo('farmer_dashboard');
    }
  };

  const handleVerifyOtpSuccess = () => {
    navigateTo('nid_verification');
  };

  const handleNidVerifySuccess = () => {
    navigateTo('buyer_home_screen');
  };

  const handleSelectProduct = (prod: MangoProduct) => {
    setSelectedProduct(prod);
    navigateTo('product_details_screen');
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id]
    );
  };

  const handleAddToCart = (prod: MangoProduct) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.product.id === prod.id);
      if (existing) {
        return prevCart.map((item) =>
          item.product.id === prod.id ? { ...item, quantity: item.quantity + 5 } : item // increment by standard 5 kg lot size
        );
      }
      return [...prevCart, { product: prod, quantity: 5 }];
    });
    alert(lang === 'bn' ? `${prod.name} (৫ কেজি) কার্টে যুক্ত করা হয়েছে!` : `${prod.nameEn || prod.name} (5 kg Lot) added to Cart successfully!`);
  };

  const handleUpdateQuantity = (productId: string, val: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId ? { ...item, quantity: Math.max(1, val) } : item
      )
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const handleAddFarmerProduct = (newProd: MangoProduct) => {
    setProducts((prev) => [newProd, ...prev]);
  };

  const handleUpdateProduct = (updatedProd: MangoProduct) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProd.id ? updatedProd : p))
    );
  };

  const handleCheckout = (cartItems: CartItem[]) => {
    const newItems: OrderItem[] = cartItems.map((item, index) => ({
      id: `ORD-${Date.now()}-${index}`,
      productName: item.product.name,
      quantity: `${item.quantity} ${item.product.unit}`,
      buyerName: lang === 'bn' ? 'তানভীর আহমেদ' : 'Tanveer Ahmed',
      status: 'new',
    }));
    setOrders((prev) => [...newItems, ...prev]);
    setCart([]);
    alert(lang === 'bn' 
      ? 'অর্ডার সফলভাবে সম্পন্ন হয়েছে! আপনার সতেজ আম রাজশাহীর বাগান থেকে প্যাকেজিং শুরু হয়েছে।' 
      : 'Order Successful! Standard safety packing boxes are being readied at Rajshahi orchards.');
    navigateTo('account_screen_buyer');
  };

  const handleUpdateOrderStatus = (id: string, newStatus: 'new' | 'packing' | 'shipped') => {
    const courierOptions = ['SA Paribahan', 'Sundarban Courier', 'Pathao Delivery', 'Steadfast'];
    const randomCourier = courierOptions[Math.floor(Math.random() * courierOptions.length)];
    const randomTrackingNum = `EAM-GEN-${Math.floor(100000 + Math.random() * 900000)}`;

    setOrders((prevOrders) =>
      prevOrders.map((o) =>
        o.id === id
          ? {
              ...o,
              status: newStatus,
              courierName: newStatus === 'shipped' ? randomCourier : undefined,
              trackingNumber: newStatus === 'shipped' ? randomTrackingNum : undefined,
            }
          : o
      )
    );
  };

  const handleLogout = () => {
    setRole('none');
    setCart([]);
    setFavorites([]);
    setHistory([]);
    setCurrentScreen('splash_role_selection');
  };

  // Screen selection routing table
  const renderScreen = () => {
    const activeClass = "screen-enter";
    switch (currentScreen) {
      case 'splash_role_selection':
        return <SplashRoleSelection onSelectRole={handleRoleSelect} lang={lang} setLang={setLang} />;

      case 'mobile_verification_otp':
        return (
          <div className={activeClass}>
            <MobileVerificationOtp onBack={goBack} onVerifySuccess={handleVerifyOtpSuccess} lang={lang} />
          </div>
        );

      case 'nid_verification':
        return (
          <div className={activeClass}>
            <NidVerification onBack={goBack} onSuccess={handleNidVerifySuccess} lang={lang} />
          </div>
        );

      case 'buyer_home_screen':
        return (
          <div className={activeClass}>
            <BuyerHomeScreen
              products={products}
              farmers={farmers}
              cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
              onAddToCart={handleAddToCart}
              onSelectProduct={handleSelectProduct}
              onNavigate={navigateTo}
              lang={lang}
            />
          </div>
        );

      case 'product_details_screen':
        return (
          <div className={activeClass}>
            {selectedProduct && (
              <ProductDetailsScreen
                product={selectedProduct}
                cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
                onBack={goBack}
                onAddToCart={handleAddToCart}
                onNavigate={navigateTo}
                lang={lang}
              />
            )}
          </div>
        );

      case 'cart_screen_buyer':
        return (
          <div className={activeClass}>
            <CartScreenBuyer
              cart={cart}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onNavigate={navigateTo}
              onCheckout={handleCheckout}
              lang={lang}
            />
          </div>
        );

      case 'messages_screen_buyer':
        return (
          <div className={activeClass}>
            <MessagesScreenBuyer
              chats={chats}
              onNavigate={navigateTo}
              cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
              lang={lang}
            />
          </div>
        );

      case 'account_screen_buyer':
        return (
          <div className={activeClass}>
            <AccountScreenBuyer
              onNavigate={navigateTo}
              onLogout={handleLogout}
              cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)}
              orders={orders}
              lang={lang}
            />
          </div>
        );

      case 'farmer_dashboard':
        return (
          <div className={activeClass}>
            <FarmerDashboard
              products={products}
              onNavigate={navigateTo}
              onLogout={handleLogout}
              onAddProduct={handleAddFarmerProduct}
              onUpdateProduct={handleUpdateProduct}
              orderCount={orders.filter(o => o.status === 'new' || o.status === 'packing').length}
              chats={chats}
              lang={lang}
            />
          </div>
        );

      case 'order_tracking_farmer':
        return (
          <div className={activeClass}>
            <OrderTrackingFarmer
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onNavigate={navigateTo}
              onLogout={handleLogout}
              lang={lang}
            />
          </div>
        );

      default:
        return <SplashRoleSelection onSelectRole={handleRoleSelect} lang={lang} setLang={setLang} />;
    }
  };

  return <div className="min-h-screen text-sans bg-surface">{renderScreen()}</div>;
}
