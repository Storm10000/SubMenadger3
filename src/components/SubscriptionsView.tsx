/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Search, 
  Trash2, 
  Edit, 
  Power, 
  Calendar, 
  CheckCircle2, 
  PauseCircle, 
  XCircle,
  TrendingDown,
  SlidersHorizontal,
  ChevronDown,
  PlayCircle,
  Terminal,
  Headphones,
  Globe,
  Plus
} from 'lucide-react';
import { Subscription, CategoryKey } from '../types';
import { formatNextBillingDate } from './DashboardView';

interface SubscriptionsViewProps {
  subscriptions: Subscription[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  onEditSubscription: (sub: Subscription) => void;
  onDeleteSubscription: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onAddNew: () => void;
  currencySymbol: string;
}

type FilterCategory = 'all' | CategoryKey;
type FilterStatus = 'all' | 'active' | 'paused' | 'cancelled';
type SortField = 'amount' | 'date' | 'name';
type SortOrder = 'asc' | 'desc';

export default function SubscriptionsView({
  subscriptions,
  searchTerm,
  setSearchTerm,
  onEditSubscription,
  onDeleteSubscription,
  onToggleStatus,
  onAddNew,
  currencySymbol,
}: SubscriptionsViewProps) {
  const [catFilter, setCatFilter] = useState<FilterCategory>('all');
  const [statusFilter, setStatusFilter] = useState<FilterStatus>('all');
  const [sortField, setSortField] = useState<SortField>('date');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');

  // Filter logic
  const filteredSubs = subscriptions.filter((sub) => {
    const matchesSearch = sub.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      (sub.description && sub.description.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCat = catFilter === 'all' || sub.category === catFilter;
    const matchesStatus = statusFilter === 'all' || sub.status === statusFilter;
    return matchesSearch && matchesCat && matchesStatus;
  });

  // Sorting logic
  const sortedSubs = [...filteredSubs].sort((a, b) => {
    let comparison = 0;
    if (sortField === 'amount') {
      comparison = a.amount - b.amount;
    } else if (sortField === 'date') {
      comparison = new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime();
    } else if (sortField === 'name') {
      comparison = a.name.localeCompare(b.name, 'ru');
    }
    return sortOrder === 'asc' ? comparison : -comparison;
  });

  // Helpers
  const getCategoryIcon = (category: CategoryKey) => {
    switch (category) {
      case 'video_cinema': return PlayCircle;
      case 'software_work': return Terminal;
      case 'music': return Headphones;
      default: return Globe;
    }
  };

  const getCategoryLabel = (category: CategoryKey) => {
    switch (category) {
      case 'video_cinema': return 'Видео и Кино';
      case 'software_work': return 'Софт и Работа';
      case 'music': return 'Музыка';
      default: return 'Другое';
    }
  };

  const getStatusChip = (status: 'active' | 'paused' | 'cancelled') => {
    switch (status) {
      case 'active':
        return (
          <span className="inline-flex items-center gap-1 border border-neutral-800 bg-[#121212] text-white text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none font-bold">
            <CheckCircle2 className="w-3 h-3 text-neutral-400" />
            АКТИВНА
          </span>
        );
      case 'paused':
        return (
          <span className="inline-flex items-center gap-1 border border-neutral-800 bg-[#121212] text-neutral-400 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none">
            <PauseCircle className="w-3 h-3 text-neutral-500" />
            ПАУЗА
          </span>
        );
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 border border-neutral-800 bg-[#121212] text-neutral-600 text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none">
            <XCircle className="w-3 h-3 text-neutral-700" />
            ОТМЕНЕНА
          </span>
        );
    }
  };

  return (
    <div className="space-y-6" id="subscriptions-view-root">
      
      {/* Search and Filters Strip */}
      <div className="bg-[#0f0f0f] border border-[#222] rounded-[24px] p-4 md:p-6 shadow-2xl flex flex-col gap-4">
        
        {/* Category Filters row */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full scrollbar-none" id="category-filters-container">
            <button
              onClick={() => setCatFilter('all')}
              className={`px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all border ${
                catFilter === 'all'
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              Все категории
            </button>
            <button
              onClick={() => setCatFilter('video_cinema')}
              className={`px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all border ${
                catFilter === 'video_cinema'
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              Видео и Кино
            </button>
            <button
              onClick={() => setCatFilter('software_work')}
              className={`px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all border ${
                catFilter === 'software_work'
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              Софт и Работа
            </button>
            <button
              onClick={() => setCatFilter('music')}
              className={`px-3.5 py-1.5 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all border ${
                catFilter === 'music'
                  ? 'bg-white text-black border-white font-bold'
                  : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
              }`}
            >
              Музыка
            </button>
          </div>

          {/* Create Button on tab strip */}
          <button
            onClick={onAddNew}
            className="md:hidden bg-white text-black p-2 rounded-none text-[10px] font-mono uppercase tracking-widest font-bold hover:bg-neutral-200 transition-all flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Добавить</span>
          </button>
        </div>

        {/* Status filters and Sorters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#222]">
          
          {/* Status filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider mr-1.5 hidden sm:inline">Статус:</span>
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all ${
                statusFilter === 'all'
                  ? 'border border-neutral-700 bg-neutral-900 text-white font-bold'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Все
            </button>
            <button
              onClick={() => setStatusFilter('active')}
              className={`px-3 py-1 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all ${
                statusFilter === 'active'
                  ? 'border border-neutral-700 bg-neutral-900 text-white font-bold'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Активные
            </button>
            <button
              onClick={() => setStatusFilter('paused')}
              className={`px-3 py-1 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all ${
                statusFilter === 'paused'
                  ? 'border border-neutral-700 bg-neutral-900 text-white font-bold'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Пауза
            </button>
            <button
              onClick={() => setStatusFilter('cancelled')}
              className={`px-3 py-1 rounded-none text-[10px] font-mono uppercase tracking-widest cursor-pointer transition-all ${
                statusFilter === 'cancelled'
                  ? 'border border-neutral-700 bg-neutral-900 text-white font-bold'
                  : 'text-neutral-500 hover:text-white'
              }`}
            >
              Отмененные
            </button>
          </div>

          {/* Sorter and Order Switchers */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-[10px] text-neutral-500 font-mono uppercase tracking-wider flex items-center gap-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Сортировать:</span>
            </span>
            
            <select
              value={sortField}
              onChange={(e) => setSortField(e.target.value as SortField)}
              className="bg-[#121212] border border-[#222] rounded-none text-[10px] font-mono uppercase tracking-widest py-1 px-2.5 focus:outline-none focus:border-white text-white font-medium cursor-pointer"
            >
              <option value="date">По дате оплаты</option>
              <option value="amount">По стоимости</option>
              <option value="name">По названию</option>
            </select>

            <button
              onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
              className="p-1.5 border border-[#222] rounded-none bg-[#121212] hover:bg-neutral-850 transition-colors text-xs font-semibold cursor-pointer text-white"
              title={sortOrder === 'asc' ? 'По возрастанию' : 'По убыванию'}
            >
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${sortOrder === 'desc' ? 'rotate-180' : ''}`} />
            </button>
          </div>

        </div>

      </div>

      {/* Grid of Subscriptions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="subscriptions-list-grid">
        {sortedSubs.length === 0 ? (
          <div className="col-span-full py-16 text-center space-y-3 bg-[#0f0f0f] border border-[#222] rounded-[32px]">
            <p className="text-neutral-400 font-mono text-xs uppercase tracking-widest italic">Подписок по данным фильтрам не найдено</p>
            <p className="text-neutral-600 font-mono text-[10px] uppercase">Попробуйте изменить запрос поиска или сбросить фильтры.</p>
            {searchTerm || catFilter !== 'all' || statusFilter !== 'all' ? (
              <button
                onClick={() => {
                  setSearchTerm('');
                  setCatFilter('all');
                  setStatusFilter('all');
                }}
                className="bg-white text-black font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-none hover:bg-neutral-200 transition-all cursor-pointer"
              >
                Сбросить фильтры
              </button>
            ) : null}
          </div>
        ) : (
          sortedSubs.map((sub) => {
            const CatIcon = getCategoryIcon(sub.category);
            return (
              <div 
                key={sub.id}
                id={`subscription-card-${sub.id}`}
                className={`bg-[#0f0f0f] border border-[#222] hover:border-neutral-500 rounded-[32px] p-6 shadow-2xl transition-all duration-300 flex flex-col justify-between group relative overflow-hidden ${
                  sub.status === 'paused' ? 'opacity-60 hover:opacity-100' : ''
                }`}
              >
                {/* Visual Category Stripe Indicator */}
                <div 
                  className="absolute top-0 left-0 right-0 h-1 transition-colors duration-300"
                  style={{
                    backgroundColor: 
                      sub.category === 'video_cinema' ? '#ffffff' :
                      sub.category === 'software_work' ? '#888888' :
                      sub.category === 'music' ? '#444444' : '#222222'
                  }}
                />

                {/* Card Header Info */}
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full border border-[#222] bg-[#121212] flex items-center justify-center text-white shrink-0">
                        <CatIcon className="w-4 h-4" />
                      </div>
                      <div className="overflow-hidden">
                        <h3 className="font-serif italic font-bold text-sm text-white truncate group-hover:text-neutral-300 transition-colors">
                          {sub.name}
                        </h3>
                        <span className="text-[9px] text-[#666] font-mono uppercase tracking-widest block mt-0.5">
                          {getCategoryLabel(sub.category)}
                        </span>
                      </div>
                    </div>
                    {getStatusChip(sub.status)}
                  </div>

                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-2 h-8 italic">
                    {sub.description || 'Описание подписки не добавлено.'}
                  </p>
                </div>

                {/* Pricing and Billing Date */}
                <div className="mt-5 pt-4 border-t border-[#222] flex items-center justify-between">
                  <div>
                    <span className="block text-[8px] text-neutral-500 font-mono uppercase tracking-widest">Плата</span>
                    <span className="font-mono font-bold text-base text-white">
                      {currencySymbol}{sub.amount.toLocaleString('ru-RU')}
                    </span>
                    <span className="text-[9px] text-neutral-500 font-mono ml-1 uppercase">
                      / {sub.billingCycle === 'monthly' ? 'мес.' : sub.billingCycle === 'yearly' ? 'год' : 'нед.'}
                    </span>
                  </div>

                  <div className="text-right">
                    <span className="block text-[8px] text-neutral-500 font-mono uppercase tracking-widest flex items-center justify-end gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>Продление</span>
                    </span>
                    <span className="text-xs font-mono text-white uppercase tracking-wider">
                      {formatNextBillingDate(sub.nextBillingDate)}
                    </span>
                  </div>
                </div>

                {/* Hover Action Controls Overlay - now beautifully fully styled and integrated */}
                <div className="mt-4 pt-3.5 border-t border-[#222] flex items-center justify-between opacity-80 group-hover:opacity-100 transition-opacity duration-200">
                  <button
                    id={`btn-toggle-sub-status-${sub.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleStatus(sub.id);
                    }}
                    className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-none border border-[#333] text-white hover:bg-neutral-900 bg-[#121212] transition-colors cursor-pointer flex items-center gap-1"
                    title={sub.status === 'active' ? 'Поставить на паузу' : 'Активировать подписку'}
                  >
                    <Power className="w-3 h-3" />
                    <span>{sub.status === 'active' ? 'Пауза' : 'Вкл.'}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      id={`btn-edit-sub-${sub.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        onEditSubscription(sub);
                      }}
                      className="p-1.5 border border-[#333] hover:bg-neutral-900 text-neutral-400 hover:text-white rounded-none bg-[#121212] transition-colors cursor-pointer"
                      title="Редактировать параметры подписки"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    <button
                      id={`btn-delete-sub-${sub.id}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm(`Вы действительно хотите удалить подписку ${sub.name}?`)) {
                          onDeleteSubscription(sub.id);
                        }
                      }}
                      className="p-1.5 border border-[#333] hover:bg-neutral-900 text-neutral-400 hover:text-white rounded-none bg-[#121212] transition-colors cursor-pointer"
                      title="Удалить подписку"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

              </div>
            );
          })
        )}
      </div>

    </div>
  );
}
