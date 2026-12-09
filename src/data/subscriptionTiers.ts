import type { SubscriptionBenefit, SubscriptionTier } from '../types';

const FREE_BENEFITS: SubscriptionBenefit[] = [
  { id: 'core-planning', label: 'Full Questionnaire, Chatbot & Edit access', type: 'feature-unlock' },
  { id: 'save-trips', label: 'Save and revisit your trips', type: 'feature-unlock' },
  { id: 'regen-limit', label: '3 trip matches per month', type: 'quota', value: '3 / month' },
];

const MONTHLY_ONLY_BENEFITS: SubscriptionBenefit[] = [
  { id: 'hotel-discount', label: '10% off partner hotel bookings', type: 'discount', value: '10%' },
  { id: 'unlimited-regen', label: 'Unlimited trip matches', type: 'quota', value: 'Unlimited' },
  { id: 'hidden-gems', label: 'Access to curated hidden-gem destinations', type: 'feature-unlock' },
  { id: 'priority-chat', label: 'Priority chatbot responses', type: 'priority', value: 'Priority' },
];

const YEARLY_ONLY_BENEFITS: SubscriptionBenefit[] = [
  { id: 'hotel-discount-yearly', label: '20% off partner hotel bookings', type: 'discount', value: '20%' },
  { id: 'concierge-replan', label: '1 free trip-concierge re-plan per year', type: 'feature-unlock' },
  { id: 'yearly-badge', label: '"Yearly Member" badge on your profile', type: 'feature-unlock' },
];

/** Yearly plan: Rp121.081 per month x 12 months. */
export const YEARLY_MONTHLY_EQUIVALENT = 121081;

export const MONTHLY_PRICE = { amount: 146952, currency: 'IDR', billingPeriod: 'month' as const };
export const YEARLY_PRICE = {
  amount: YEARLY_MONTHLY_EQUIVALENT * 12,
  currency: 'IDR',
  billingPeriod: 'year' as const,
};

/** Formats a Rupiah amount with dot thousand separators and every digit, e.g. Rp146.952. */
export function formatRupiah(amount: number): string {
  return `Rp${Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

/** "Pay as you go" bundle: a fixed number of trip-match generations that never expire. */
export const PAY_AS_YOU_GO_BUNDLE_SIZE = 10;
export const PAY_AS_YOU_GO_PRICE = { amount: 275880, currency: 'IDR' };

export const PAY_AS_YOU_GO_BENEFITS: SubscriptionBenefit[] = [
  { id: 'payg-matches', label: `${PAY_AS_YOU_GO_BUNDLE_SIZE} trip generations`, type: 'quota', value: `${PAY_AS_YOU_GO_BUNDLE_SIZE}` },
  { id: 'payg-no-expiry', label: 'No expiry — use them whenever you like', type: 'feature-unlock' },
  { id: 'payg-full-access', label: 'Full Questionnaire, Chatbot, Edit & Save access', type: 'feature-unlock' },
];

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: 'free',
    name: 'Free',
    price: { amount: 0, currency: 'IDR', billingPeriod: null },
    benefits: FREE_BENEFITS,
  },
  {
    id: 'monthly',
    name: 'Monthly',
    price: MONTHLY_PRICE,
    benefits: [...FREE_BENEFITS.filter((b) => b.id !== 'regen-limit'), ...MONTHLY_ONLY_BENEFITS],
  },
  {
    id: 'yearly',
    name: 'Yearly',
    price: YEARLY_PRICE,
    benefits: [
      ...FREE_BENEFITS.filter((b) => b.id !== 'regen-limit'),
      ...MONTHLY_ONLY_BENEFITS,
      ...YEARLY_ONLY_BENEFITS,
    ],
  },
];

export function getTier(id: SubscriptionTier['id']): SubscriptionTier {
  return SUBSCRIPTION_TIERS.find((t) => t.id === id) ?? SUBSCRIPTION_TIERS[0];
}

export const FREE_MONTHLY_REGENERATION_LIMIT = 3;

export const HOTEL_DISCOUNT_BY_TIER: Record<SubscriptionTier['id'], number> = {
  free: 0,
  monthly: 10,
  yearly: 20,
};
