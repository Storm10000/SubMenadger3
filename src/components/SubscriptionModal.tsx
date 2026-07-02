/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { X, Sparkles, Check, Music, Film, Laptop, AlertCircle } from 'lucide-react';
import { Subscription, CategoryKey } from '../types';

interface SubscriptionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (subscription: Subscription) => void;
  editingSubscription: Subscription | null;
  currencySymbol: string;
}

interface Template {
  name: string;
  amount: number;
  category: CategoryKey;
  description: string;
  billingCycle: 'monthly' | 'yearly' | 'weekly';
}

const QUICK_TEMPLATES: Template[] = [
  { 
    name: 'Spotify Premium', 
    amount: 299, 
    category: 'music', 
    description: 'Семейная подписка на музыку без рекламы в высоком качестве.',
    billingCycle: 'monthly'
  },
  { 
    name: 'Netflix Premium', 
    amount: 999, 
    category: 'video_cinema', 
    description: 'Просмотр фильмов и сериалов в Ultra HD качестве на 4 экранах.',
    billingCycle: 'monthly'
  },
  { 
    name: 'Dropbox Pro', 
    amount: 499, 
    category: 'software_work', 
    description: 'Облачное хранилище на 2 ТБ для резервных копий и файлов.',
    billingCycle: 'monthly'
  },
  { 
    name: 'ChatGPT Plus', 
    amount: 737, 
    category: 'software_work', 
    description: 'Доступ к продвинутым моделям ИИ, плагинам и быстрому отклику.',
    billingCycle: 'monthly'
  },
  { 
    name: 'YouTube Premium', 
    amount: 399, 
    category: 'video_cinema', 
    description: 'Просмотр видеороликов без рекламы, фоновый режим и офлайн-скачивание.',
    billingCycle: 'monthly'
  }
];

export default function SubscriptionModal({
  isOpen,
  onClose,
  onSave,
  editingSubscription,
  currencySymbol,
}: SubscriptionModalProps) {
  // Form State
  const [name, setName] = useState('');
  const [amount, setAmount] = useState<number | ''>('');
  const [category, setCategory] = useState<CategoryKey>('video_cinema');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly' | 'weekly'>('monthly');
  const [nextBillingDate, setNextBillingDate] = useState('2026-07-03');
  const [status, setStatus] = useState<'active' | 'paused' | 'cancelled'>('active');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');

  // Handle Initial State on Edit load
  useEffect(() => {
    if (editingSubscription) {
      setName(editingSubscription.name);
      setAmount(editingSubscription.amount);
      setCategory(editingSubscription.category);
      setBillingCycle(editingSubscription.billingCycle);
      setNextBillingDate(editingSubscription.nextBillingDate);
      setStatus(editingSubscription.status);
      setDescription(editingSubscription.description || '');
      setError('');
    } else {
      // Clear values for fresh Creation form
      setName('');
      setAmount('');
      setCategory('video_cinema');
      setBillingCycle('monthly');
      setNextBillingDate('2026-07-03');
      setStatus('active');
      setDescription('');
      setError('');
    }
  }, [editingSubscription, isOpen]);

  if (!isOpen) return null;

  // Apply quick template
  const applyTemplate = (tpl: Template) => {
    setName(tpl.name);
    setAmount(tpl.amount);
    setCategory(tpl.category);
    setBillingCycle(tpl.billingCycle);
    setDescription(tpl.description);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Пожалуйста, введите название подписки.');
      return;
    }
    if (amount === '' || amount <= 0) {
      setError('Пожалуйста, укажите корректную стоимость больше нуля.');
      return;
    }
    if (!nextBillingDate) {
      setError('Пожалуйста, укажите дату следующего списания.');
      return;
    }

    const subData: Subscription = {
      id: editingSubscription ? editingSubscription.id : `sub-${Date.now()}`,
      name: name.trim(),
      amount: Number(amount),
      currency: editingSubscription ? editingSubscription.currency : currencySymbol,
      billingCycle,
      category,
      nextBillingDate,
      status,
      description: description.trim(),
    };

    onSave(subData);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in" id="subscription-modal-overlay">
      
      {/* Modal Container */}
      <div className="bg-[#0f0f0f] border border-[#222] shadow-2xl rounded-[32px] w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh] animate-slide-up">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-[#222] flex justify-between items-center bg-[#121212]">
          <div className="flex items-center gap-2">
            <span className="p-1.5 border border-neutral-800 bg-[#151515] text-white rounded-none">
              <Sparkles className="w-4 h-4" />
            </span>
            <h3 className="font-serif italic font-bold text-sm md:text-base text-white">
              {editingSubscription ? 'Редактировать подписку' : 'Добавить новую подписку'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-900 rounded-none text-neutral-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Content Body */}
        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-5 bg-[#0f0f0f]">
          
          {/* Quick Templates (only when adding a new one) */}
          {!editingSubscription && (
            <div className="space-y-2">
              <span className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2 flex items-center gap-1">
                Быстрые шаблоны
              </span>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none" id="templates-row">
                {QUICK_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.name}
                    type="button"
                    onClick={() => applyTemplate(tpl)}
                    className="shrink-0 bg-[#121212] hover:bg-neutral-900 border border-[#222] px-3.5 py-2 rounded-none text-[10px] font-mono uppercase tracking-widest text-neutral-300 transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    {tpl.category === 'music' ? (
                      <Music className="w-3.5 h-3.5 text-neutral-400" />
                    ) : tpl.category === 'video_cinema' ? (
                      <Film className="w-3.5 h-3.5 text-white" />
                    ) : (
                      <Laptop className="w-3.5 h-3.5 text-neutral-400" />
                    )}
                    <span>{tpl.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Validation Error Message */}
          {error && (
            <div className="bg-[#2a1111] border border-[#522] text-red-400 px-4 py-2.5 rounded-none text-xs flex items-center gap-2 font-mono" id="modal-error-banner">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Form Fields Grid */}
          <div className="space-y-4">
            
            {/* Title */}
            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Название подписки *
              </label>
              <input
                id="modal-input-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white transition-all"
                placeholder="Например: Netflix Premium, VPN, Яндекс Плюс..."
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Cost Amount */}
              <div>
                <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                  Плата ({currencySymbol}) *
                </label>
                <input
                  id="modal-input-amount"
                  type="number"
                  min="0"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value === '' ? '' : Number(e.target.value))}
                  className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white transition-all font-bold"
                  placeholder="399"
                  required
                />
              </div>

              {/* Billing Cycle */}
              <div>
                <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                  Период оплаты
                </label>
                <select
                  value={billingCycle}
                  onChange={(e) => setBillingCycle(e.target.value as 'monthly' | 'yearly' | 'weekly')}
                  className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white cursor-pointer uppercase tracking-wider"
                >
                  <option value="weekly">Еженедельно</option>
                  <option value="monthly">Ежемесячно</option>
                  <option value="yearly">Ежегодно</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Category */}
              <div>
                <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                  Категория
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CategoryKey)}
                  className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white cursor-pointer uppercase tracking-wider"
                >
                  <option value="video_cinema">Видео и Кино</option>
                  <option value="software_work">Софт и Работа</option>
                  <option value="music">Музыка</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              {/* Next Billing Date */}
              <div>
                <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                  Очередной платеж *
                </label>
                <input
                  id="modal-input-date"
                  type="date"
                  value={nextBillingDate}
                  onChange={(e) => setNextBillingDate(e.target.value)}
                  className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white"
                  required
                />
              </div>
            </div>

            {/* Status Button Toggle */}
            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Статус подписки
              </label>
              <div className="grid grid-cols-3 gap-2.5" id="modal-status-group">
                {[
                  { key: 'active', label: 'Активна' },
                  { key: 'paused', label: 'На паузе' },
                  { key: 'cancelled', label: 'Отменена' }
                ].map((st) => (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => setStatus(st.key as 'active' | 'paused' | 'cancelled')}
                    className={`px-2 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest border transition-all text-center cursor-pointer ${
                      status === st.key
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Заметки / Описание
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2 text-xs text-white font-mono focus:outline-none focus:border-white transition-all resize-none"
                placeholder="Дополнительные детали, тарифный план или привязанная карта..."
              />
            </div>

          </div>

          {/* Action Buttons Footer */}
          <div className="pt-5 border-t border-[#222] flex items-center justify-end gap-3 bg-[#0f0f0f]">
            <button
              type="button"
              onClick={onClose}
              className="bg-[#121212] hover:bg-[#1a1a1a] border border-[#222] hover:border-neutral-500 text-neutral-400 px-4 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest font-bold transition-all cursor-pointer"
            >
              Отмена
            </button>
            <button
              id="btn-save-subscription-modal"
              type="submit"
              className="bg-white hover:bg-neutral-200 text-black px-5 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest font-bold transition-all flex items-center gap-1.5 cursor-pointer active:scale-98"
            >
              <Check className="w-4 h-4" />
              <span>Сохранить подписку</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}
