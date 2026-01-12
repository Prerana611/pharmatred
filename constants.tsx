
import React from 'react';
import { Product, Company, Inquiry, Order } from './types';

export const FEATURED_COMPANIES: Company[] = [
  { id: '1', name: 'Pfizer Tech', logo: 'https://picsum.photos/seed/pfizer/100', rating: 4.9, category: 'Vaccines' },
  { id: '2', name: 'MediCare Glo', logo: 'https://picsum.photos/seed/medicare/100', rating: 4.7, category: 'General' },
  { id: '3', name: 'Nova Pharma', logo: 'https://picsum.photos/seed/nova/100', rating: 4.8, category: 'Neurology' },
  { id: '4', name: 'BioCure', logo: 'https://picsum.photos/seed/biocure/100', rating: 4.6, category: 'Oncology' },
];

export const MOCK_INQUIRIES: Inquiry[] = [
  { id: 'inq_1', inquiry_number: 'INQ-1002', buyer_id: 'u1', supplier_id: 's1', product_name: 'Dolo 650 Tablet', inquiry_type: 'price_quote', message: 'Looking for bulk pricing for 5000 units.', status: 'new', date: '2024-05-15' },
  { id: 'inq_2', inquiry_number: 'INQ-1005', buyer_id: 'u1', supplier_id: 's2', product_name: 'Amoxicillin Caps', inquiry_type: 'sample_request', message: 'Requesting a test sample for QA verification.', status: 'responded', date: '2024-05-10' }
];

export const MOCK_ORDERS: Order[] = [
  { id: 'ord_1', order_number: 'ORD-5521', buyer_id: 'u1', supplier_id: 's1', product_name: 'Paracetamol 500mg', quantity: 2000, total_price: 1200, status: 'processing', date: '2024-05-14' },
  { id: 'ord_2', order_number: 'ORD-5524', buyer_id: 'u1', supplier_id: 's3', product_name: 'Vitamin C 1000mg', quantity: 500, total_price: 450, status: 'shipped', date: '2024-05-12' }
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
