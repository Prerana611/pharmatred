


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
  internal_sku?: string;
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
  quantity: any;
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



export interface Company {
  id: string;
  name: string;
  logo: string;
  rating: number;
  category: string;
}

// --- User & Auth Types ---
export interface User {
  id: string;
  name: string;
  email: string;
  role: 'buyer' | 'seller' | 'admin';
  company: string;
  phone?: string;
  password_hash?: string; // Mock only
  status?: 'active' | 'inactive' | 'suspended';
  email_verified_at?: string;
  created_at?: string;
}

// --- Supplier Profile Types (ERD Based) ---
export type CompanyType = 'manufacturer' | 'distributor' | 'wholesaler' | 'pharmacy_chain';
export type KYCStatus = 'pending' | 'verified' | 'rejected' | 'under_review';
export type TrustBadge = 'verified_supplier' | 'premium_supplier' | 'certified_manufacturer';

export interface Supplier {
  id: string;
  user_id: string;
  company_name: string;
  company_slug: string; // UK
  company_type: CompanyType;
  year_established: number;
  description?: string;
  website_url?: string;
  logo_url?: string;

  // Compliance
  gst_number: string;
  gst_verified: boolean;
  drug_license_number: string;
  kyc_status: KYCStatus;
  profile_completion_score: number; // 0-100
  trust_badge?: TrustBadge;

  // Address & Meta
  address: {
    street: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
  };

  created_at: string;
}

export interface SupplierContact {
  id: string;
  supplier_id: string;
  name: string;
  designation: string;
  email: string;
  phone: string;
  is_primary: boolean;
}

export interface KYCDocument {
  id: string;
  supplier_id: string;
  document_type: 'business_license' | 'drug_license' | 'gst_certificate' | 'gmp_certificate';
  file_url: string;
  document_number?: string;
  verification_status: 'pending' | 'verified' | 'rejected';
  expiry_date?: string;
  uploaded_at: string;
}

export interface RFQ {
  id: string;
  rfq_number: string;
  buyer_id: string;
  title: string;
  description: string;
  products_required: {
    name: string;
    quantity: number;
    unit: string;
    target_price?: number;
  }[];
  deadline: string;
  status: 'draft' | 'open' | 'closed' | 'awarded';
  visibility: 'public' | 'private';
  invited_suppliers?: string[];
  winning_quote_id?: string;
  created_at: string;
}

export interface Quote {
  id: string;
  rfq_id: string;
  supplier_id: string;
  line_items: {
    product_name: string;
    quantity: number;
    unit_price: number;
    total: number;
  }[];
  total_amount: number;
  currency: string;
  validity_days: number;
  terms?: string;
  status: 'draft' | 'submitted' | 'accepted' | 'rejected';
  submitted_at: string;
}

export enum ViewState {
  HERO = 'HERO',
  BUYER_SEARCH = 'BUYER_SEARCH',
  SELLER_FORM = 'SELLER_FORM',
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
  SELLER_DASHBOARD = 'SELLER_DASHBOARD',
  BUYER_DASHBOARD = 'BUYER_DASHBOARD',
  ERP_CONNECT = 'ERP_CONNECT',
  ADD_PRODUCT = 'ADD_PRODUCT',
  REGISTER = 'REGISTER'
}
