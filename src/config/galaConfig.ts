import { DONATION_UNAVAILABLE } from "@/config/publicSiteNotices";
/**
 * NESA-Africa Gala 2026 Configuration
 * Typed constants for tickets, donations, and payment methods
 */

import { PROGRAMME_END_LABEL } from "@/config/programme";

// ============== TICKET TIERS ==============

export type TicketTierType = 'GENERAL' | 'PREMIUM' | 'VIP' | 'VVIP';

export interface TicketTier {
  id: TicketTierType;
  name: string;
  price: number;
  currency: string;
  description: string;
  seatingNote: string;
  features: string[];
  maxPerOrder: number;
}

export const TICKET_TIERS: TicketTier[] = [];

// ============== DONATION CAUSES ==============

export type DonationCauseType = 
  | 'EDUAID_GENERAL'
  | 'REBUILD_MY_SCHOOL'
  | 'SPONSOR_STUDENT'
  | 'TVET_SPONSORSHIP';

export interface DonationCause {
  id: DonationCauseType;
  name: string;
  description: string;
  icon: string;
}

export const DONATION_CAUSES: DonationCause[] = [
  {
    id: 'EDUAID_GENERAL',
    name: 'EduAid-Africa (General Support)',
    description: 'Support educational initiatives across Africa',
    icon: '📚',
  },
  {
    id: 'REBUILD_MY_SCHOOL',
    name: 'Rebuild My School (2026–2027)',
    description: 'NESA-Africa Legacy Project for school reconstruction',
    icon: '🏫',
  },
  {
    id: 'SPONSOR_STUDENT',
    name: 'Sponsor a Student',
    description: 'Fund education for a deserving student',
    icon: '🎓',
  },
  {
    id: 'TVET_SPONSORSHIP',
    name: 'TVET Sponsorship / Grant',
    description: 'Technical and vocational education training support',
    icon: '🔧',
  },
];

// ============== DONATION FREQUENCY ==============

export type DonationFrequencyType = 'ONE_TIME' | 'MONTHLY' | 'CORPORATE';

export interface DonationFrequency {
  id: DonationFrequencyType;
  label: string;
  description: string;
}

export const DONATION_FREQUENCIES: DonationFrequency[] = [
  {
    id: 'ONE_TIME',
    label: 'One-Time',
    description: 'Make a single donation',
  },
  {
    id: 'MONTHLY',
    label: 'Monthly',
    description: 'Continuous monthly giving',
  },
  {
    id: 'CORPORATE',
    label: 'Corporate',
    description: 'Corporate/Partner sponsorship (request invoice/pledge)',
  },
];

// ============== PAYMENT METHODS ==============

export type PaymentMethodType = 
  | 'GFA_WALLET'
  | 'PAYSTACK'
  | 'TRANSACTPAY'
  | 'TAPTAP_SEND'
  | 'ZELLE'
  | 'BANCABLE';

export interface PaymentMethod {
  id: PaymentMethodType;
  name: string;
  icon: string;
  available: boolean;
}

export const PAYMENT_METHODS: PaymentMethod[] = [
  { id: 'GFA_WALLET', name: 'GFA Wallet', icon: '💳', available: true },
  { id: 'PAYSTACK', name: 'Paystack', icon: '🏦', available: true },
  { id: 'TRANSACTPAY', name: 'Transactpay', icon: '💵', available: true },
  { id: 'TAPTAP_SEND', name: 'TapTap Send', icon: '📱', available: true },
  { id: 'ZELLE', name: 'Zelle', icon: '💸', available: true },
  { id: 'BANCABLE', name: 'Bancable', icon: '🏧', available: true },
];

// ============== EVENT DETAILS ==============
// Canonical Gala date lives in @/config/programme — never retype it here.

export const GALA_EVENT = {
  name: 'NESA-Africa 2026 Online Recognition Programme',
  date: PROGRAMME_END_LABEL,
  year: 2026,
  time: 'Programme time to be announced',
  venue: 'Online programme',
  city: 'Online only',
  dressCode: 'Not applicable',
};

// ============== FAQ ==============

export interface FAQItem {
  question: string;
  answer: string;
}

export const GALA_FAQS: FAQItem[] = [
  {
    question: 'Can I donate monthly?',
    answer: DONATION_UNAVAILABLE,
  },
];

// ============== AGC DISCLOSURE ==============

export const AGC_DISCLOSURE = {
  title: 'GFAwzip Wallet Disclosure',
  points: [
    'The GFAwzip Wallet is a payment channel used only for authorised transactions (merchandise, donations, sponsorship and membership dues).',
    'No cash-out. No withdrawals.',
  ],
};

// ============== CHECKOUT INFO ==============

export const CHECKOUT_INFO = {
  ticketDeliverables: [],
  donationDeliverables: [
    'Receipt/confirmation',
  ],
  monthlyDonorBenefits: [
    'Next charge date shown',
    'Manage/cancel instructions provided',
    'Monthly Fundraising Receipt Report',
  ],
};
