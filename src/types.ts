export type Role = 'buyer' | 'seller' | 'none';

export type ScreenId =
  | 'splash_role_selection'
  | 'mobile_verification_otp'
  | 'nid_verification'
  | 'buyer_home_screen'
  | 'product_details_screen'
  | 'cart_screen_buyer'
  | 'messages_screen_buyer'
  | 'account_screen_buyer'
  | 'farmer_dashboard'
  | 'order_tracking_farmer';

export interface MangoProduct {
  id: string;
  name: string;
  nameEn?: string;
  price: number;
  originalPrice?: number;
  unit: string;
  unitEn?: string;
  image: string;
  rating: number;
  verified: boolean;
  tag?: string;
  tagEn?: string;
  farmerName: string;
  farmerNameEn?: string;
  farmerImage: string;
  farmerLocation: string;
  farmerLocationEn?: string;
  description: string;
  descriptionEn?: string;
}

export interface CartItem {
  product: MangoProduct;
  quantity: number; // in kg
}

export interface Farmer {
  id: string;
  name: string;
  nameEn?: string;
  location: string;
  locationEn?: string;
  rating: number;
  image: string;
  verified: boolean;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderImage: string;
  lastMessage: string;
  time: string;
  online: boolean;
  unreadCount?: number;
}

export interface OrderItem {
  id: string;
  productName: string;
  quantity: string;
  buyerName: string;
  status: 'new' | 'packing' | 'shipped';
  courierName?: string;
  trackingNumber?: string;
}
