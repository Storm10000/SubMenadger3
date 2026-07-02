/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  currency: string;
  billingCycle: 'monthly' | 'yearly' | 'weekly';
  category: 'video_cinema' | 'software_work' | 'music' | 'other';
  nextBillingDate: string; // ISO date format YYYY-MM-DD
  status: 'active' | 'paused' | 'cancelled';
  description?: string;
}

export type CategoryKey = 'video_cinema' | 'software_work' | 'music' | 'other';

export interface CategoryMeta {
  key: CategoryKey;
  label: string;
  percentage: number;
  count: number;
  color: string;
  bgColor: string;
  iconName: string;
}

export interface UserProfile {
  name: string;
  plan: string;
  avatarUrl: string;
}

export interface AppSettings {
  currency: string;
  language: 'ru' | 'en';
  theme: 'light' | 'dark';
}
