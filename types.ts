
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'buyer' | 'seller';
  avatar?: string;
}

export interface Product {
  id: string;
  supplier_id?: string;
  category_id?: string;
  product_name: string;
  generic_name: string;
  brand_name: string;
  cas_number?: string;
  dosage_form: string;
  strength: string;
  composition?: string;
  therapeutic_class: string;
  packaging?: any;
  moq: number;
  moq_unit: string;
  lead_time_days: number;
  price_range: { min: number, max: number, currency: string };
  certifications?: any;
  images?: string[];
  import_source?: 'manual' | 'scrape' | 'ocr';
  import_confidence?: number;
  status: 'active' | 'draft' | 'pending' | 'archived';
  rating?: number; // For UI display
  seller?: string; // For UI display
}

export interface Inquiry {
  id: string;
  inquiry_number: string;
  buyer_id: string;
  supplier_id: string;
  product_name: string;
  inquiry_type: 'general' | 'price_quote' | 'sample_request';
  message: string;
  status: 'new' | 'responded' | 'closed';
  date: string;
}

export interface Order {
  id: string;
  order_number: string;
  buyer_id: string;
  supplier_id: string;
  product_name: string;
  quantity: number;
  total_price: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
}

export interface ErpConnection {
  id: string;
  supplier_id: string;
  erp_type: 'SAP' | 'Oracle' | 'Microsoft Dynamics' | 'NetSuite';
  connection_status: 'connected' | 'disconnected' | 'failed';
  last_sync_at: string;
}

export interface RFQ {
  id: string;
  rfq_number: string;
  buyer_id: string;
  title: string;
  description: string;
  deadline: string;
  status: 'open' | 'closed' | 'awarded';
}

export interface Company {
  id: string;
  name: string;
  logo: string;
  rating: number;
  category: string;
}

export enum ViewState {
  HERO = 'HERO',
  BUYER_SEARCH = 'BUYER_SEARCH',
  SELLER_FORM = 'SELLER_FORM',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  SELLER_DASHBOARD = 'SELLER_DASHBOARD',
  BUYER_DASHBOARD = 'BUYER_DASHBOARD',
  ERP_CONNECT = 'ERP_CONNECT'
}
