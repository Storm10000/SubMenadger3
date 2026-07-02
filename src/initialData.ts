/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Subscription } from './types';

export const INITIAL_SUBSCRIPTIONS: Subscription[] = [
  {
    id: 'sub-1',
    name: 'Spotify Premium',
    amount: 299,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'music',
    nextBillingDate: '2026-07-03', // Tomorrow, since current local time is 2026-07-02
    status: 'active',
    description: 'Семейная подписка на музыку без рекламы в высоком качестве.'
  },
  {
    id: 'sub-2',
    name: 'Netflix',
    amount: 999,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'video_cinema',
    nextBillingDate: '2026-10-15',
    status: 'active',
    description: 'Просмотр фильмов и сериалов в Ultra HD.'
  },
  {
    id: 'sub-3',
    name: 'Dropbox',
    amount: 499,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'software_work',
    nextBillingDate: '2026-10-18',
    status: 'active',
    description: 'Облачное хранилище на 2 ТБ для рабочих документов.'
  },
  {
    id: 'sub-4',
    name: 'YouTube Premium',
    amount: 399,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'video_cinema',
    nextBillingDate: '2026-07-28',
    status: 'active',
    description: 'Музыка и видео без рекламы, фоновый режим.'
  },
  {
    id: 'sub-5',
    name: 'Apple TV+',
    amount: 299,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'video_cinema',
    nextBillingDate: '2026-07-19',
    status: 'active',
    description: 'Оригинальные сериалы и фильмы от Apple.'
  },
  {
    id: 'sub-6',
    name: 'Кинопоиск',
    amount: 3905,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'video_cinema',
    nextBillingDate: '2026-07-12',
    status: 'active',
    description: 'Фильмы, сериалы и Яндекс Плюс.'
  },
  {
    id: 'sub-7',
    name: 'Adobe Creative Cloud',
    amount: 2499,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'software_work',
    nextBillingDate: '2026-07-25',
    status: 'active',
    description: 'Полный пакет графических программ для дизайна и монтажа.'
  },
  {
    id: 'sub-8',
    name: 'ChatGPT Plus',
    amount: 737,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'software_work',
    nextBillingDate: '2026-07-14',
    status: 'active',
    description: 'Доступ к продвинутым моделям GPT-4 и функциям AI.'
  },
  {
    id: 'sub-9',
    name: 'Яндекс Музыка (Плюс)',
    amount: 2813.50,
    currency: '₽',
    billingCycle: 'monthly',
    category: 'music',
    nextBillingDate: '2026-07-22',
    status: 'active',
    description: 'Музыкальный стриминг и кэшбэк баллами.'
  }
];
