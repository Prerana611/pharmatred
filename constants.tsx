import React from 'react';
import { Product, Inquiry, Order, RFQ, Quote } from './types';

// Mock Data
export const FEATURED_COMPANIES = [
  {
    id: 'c1',
    name: 'Pfizer Inc.',
    logo: 'https://logo.clearbit.com/pfizer.com',
    rating: 4.9,
    verified: true,
    badges: ['GMP', 'FDA', 'ISO 9001'],
    // New fields
    kyc_status: 'verified',
    gst_number: '27AAACP5678L1Z5',
    drug_license_number: 'MH-MZ4-192837',
    year_established: 1849,
    profile_completion_score: 100
  },
  {
    id: 'c2',
    name: 'Novartis AG',
    logo: 'https://logo.clearbit.com/novartis.com',
    rating: 4.8,
    verified: true,
    badges: ['GMP', 'EU-GMP'],
    kyc_status: 'verified',
    gst_number: '29BBBCN1234K1Z2',
    drug_license_number: 'KA-B2B-112233',
    year_established: 1996,
    profile_completion_score: 95
  },
  {
    id: 'c3',
    name: 'Sanofi',
    logo: 'https://logo.clearbit.com/sanofi.com',
    rating: 4.7,
    verified: true,
    badges: ['ISO 14001'],
    kyc_status: 'verified',
    gst_number: '07CCCDO9876J1Z1',
    drug_license_number: 'DL-IND-998877',
    year_established: 1973,
    profile_completion_score: 88
  },
  {
    id: 'c4',
    name: 'Sun Pharma',
    logo: 'https://logo.clearbit.com/sunpharma.com',
    rating: 4.6,
    verified: true,
    badges: ['WHO-GMP'],
    kyc_status: 'verified',
    gst_number: '24DDDDP4567H1Z0',
    drug_license_number: 'GJ-FDA-445566',
    year_established: 1983,
    profile_completion_score: 92
  },
];

export const MOCK_INQUIRIES: Inquiry[] = [
  { id: 'inq_1', inquiry_number: 'INQ-1002', buyer_id: 'u1', supplier_id: 's1', product_name: 'Dolo 650 Tablet', inquiry_type: 'price_quote', message: 'Looking for bulk pricing for 5000 units.', status: 'new', date: '2024-05-15' },
  { id: 'inq_2', inquiry_number: 'INQ-1005', buyer_id: 'u1', supplier_id: 's2', product_name: 'Amoxicillin Caps', inquiry_type: 'sample_request', message: 'Requesting a test sample for QA verification.', status: 'responded', date: '2024-05-10' }
];

export const MOCK_ORDERS: Order[] = [
  {
    id: 'o1', order_number: 'ORD-2024-001', product_name: 'Paracetamol Bulk API', quantity: '500kg', total_price: 12500, status: 'shipped', date: '2024-03-10',
    buyer_id: '',
    supplier_id: ''
  },
  {
    id: 'o2', order_number: 'ORD-2024-002', product_name: 'Amoxicillin Capsules', quantity: '1000 boxes', total_price: 5400, status: 'processing', date: '2024-03-12',
    buyer_id: '',
    supplier_id: ''
  },
];

export const MOCK_RFQS: RFQ[] = [
  {
    id: 'rfq1',
    rfq_number: 'RFQ-2024-089',
    buyer_id: 'u1',
    title: 'Bulk Paracetamol IP Supply',
    description: 'Looking for verified manufacturers for yearly contract of Paracetamol IP grade. Monthly requirement 5MT.',
    products_required: [
      { name: 'Paracetamol IP', quantity: 5000, unit: 'kg', target_price: 4.5 }
    ],
    deadline: '2024-04-15',
    status: 'open',
    visibility: 'public',
    created_at: '2024-03-20',
    invited_suppliers: []
  },
  {
    id: 'rfq2',
    rfq_number: 'RFQ-2024-092',
    buyer_id: 'u1',
    title: 'Metformin HCl Granules',
    description: 'Urgent requirement for Metformin HCl DC Granules. Ready stock preferred.',
    products_required: [
      { name: 'Metformin HCl', quantity: 2000, unit: 'kg' }
    ],
    deadline: '2024-03-25',
    status: 'open',
    visibility: 'public',
    created_at: '2024-03-21',
    invited_suppliers: []
  }
];

export const MOCK_QUOTES: Quote[] = [
  {
    id: 'q1',
    rfq_id: 'rfq1',
    supplier_id: 'u2',
    line_items: [
      { product_name: 'Paracetamol IP', quantity: 5000, unit_price: 4.8, total: 24000 }
    ],
    total_amount: 24000,
    currency: 'USD',
    validity_days: 30,
    terms: '50% advance, balance against BL.',
    status: 'submitted',
    submitted_at: '2024-03-22'
  }
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    product_name: 'Dolo 650',
    generic_name: 'Paracetamol',
    brand_name: 'Dolo 650 Tablet',
    dosage_form: 'Tablet',
    strength: '650mg',
    therapeutic_class: 'Analgesic',
    moq: 1000,
    moq_unit: 'Packs',
    lead_time_days: 3,
    price_range: { min: 5.50, max: 6.00, currency: 'USD' },
    status: 'active',
    seller: 'Micro Labs',
    rating: 4.9,
    images: ['https://picsum.photos/seed/dolo1/200']
  },
  {
    id: '1b',
    product_name: 'Dolo Cold & Flu',
    generic_name: 'Paracetamol + Phenylephrine',
    brand_name: 'Dolo Cold & Flu',
    dosage_form: 'Tablet',
    strength: '500mg/5mg',
    therapeutic_class: 'Antipyretic',
    moq: 500,
    moq_unit: 'Packs',
    lead_time_days: 5,
    price_range: { min: 7.20, max: 8.00, currency: 'USD' },
    status: 'active',
    seller: 'Micro Labs',
    rating: 4.7,
    images: ['https://picsum.photos/seed/dolo2/200']
  },
  {
    id: '3',
    product_name: 'Amoxicillin',
    generic_name: 'Amoxicillin',
    brand_name: 'Amoxicillin Caps',
    dosage_form: 'Capsule',
    strength: '500mg',
    therapeutic_class: 'Antibiotic',
    moq: 100,
    moq_unit: 'Boxes',
    lead_time_days: 14,
    price_range: { min: 24.99, max: 28.00, currency: 'USD' },
    status: 'active',
    seller: 'Nova Pharma',
    rating: 4.8,
    images: ['https://picsum.photos/seed/pill3/200']
  },
  {
    id: '5',
    product_name: 'Paracetamol',
    generic_name: 'Paracetamol',
    brand_name: 'Paracetamol 500mg',
    dosage_form: 'Tablet',
    strength: '500mg',
    therapeutic_class: 'Analgesic',
    moq: 5000,
    moq_unit: 'Packs',
    lead_time_days: 2,
    price_range: { min: 12.00, max: 14.00, currency: 'USD' },
    status: 'active',
    seller: 'Pfizer Tech',
    rating: 4.5,
    images: ['https://picsum.photos/seed/pill1/200']
  },
];

export const BADGES = ["Marketplace", "ERP Sync Ready", "Verified Supply", "Global Logistics", "Direct API"];
