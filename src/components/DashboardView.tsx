/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  TrendingDown, 
  PlayCircle, 
  Terminal, 
  Headphones, 
  HelpCircle,
  ChevronRight,
  Music,
  Film,
  Laptop,
  Globe,
  Plus
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { Subscription, CategoryKey } from '../types';

interface DashboardViewProps {
  subscriptions: Subscription[];
  setActiveTab: (tab: string) => void;
  onEditSubscription: (sub: Subscription) => void;
  onAddNew: () => void;
  currencySymbol: string;
}

// Format billing dates relative to localized Russian anchor (2026-07-02)
export function formatNextBillingDate(dateStr: string): string {
  const todayStr = '2026-07-02';
  const tomorrowStr = '2026-07-03';
  
  if (dateStr === todayStr) return 'Сегодня';
  if (dateStr === tomorrowStr) return 'Завтра';
  
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr;
  
  const months = [
    'Января', 'Февраля', 'Марта', 'Апреля', 'Мая', 'Июня',
    'Июля', 'Августа', 'Сентября', 'Октября', 'Ноября', 'Декабря'
  ];
  return `${d.getDate()} ${months[d.getMonth()]}`;
}

export default function DashboardView({
  subscriptions,
  setActiveTab,
  onEditSubscription,
  onAddNew,
  currencySymbol,
}: DashboardViewProps) {
  // Calculate stats dynamically
  const activeSubs = subscriptions.filter(s => s.status === 'active');
  const totalMonthlySpend = activeSubs.reduce((acc, sub) => {
    let monthlyAmount = sub.amount;
    if (sub.billingCycle === 'yearly') {
      monthlyAmount = sub.amount / 12;
    } else if (sub.billingCycle === 'weekly') {
      monthlyAmount = sub.amount * 4.33;
    }
    return acc + monthlyAmount;
  }, 0);

  // Group by categories
  const categoryTotals = activeSubs.reduce((acc, sub) => {
    let monthlyAmount = sub.amount;
    if (sub.billingCycle === 'yearly') {
      monthlyAmount = sub.amount / 12;
    } else if (sub.billingCycle === 'weekly') {
      monthlyAmount = sub.amount * 4.33;
    }
    acc[sub.category] = (acc[sub.category] || 0) + monthlyAmount;
    return acc;
  }, {} as Record<CategoryKey, number>);

  const categoryCounts = activeSubs.reduce((acc, sub) => {
    acc[sub.category] = (acc[sub.category] || 0) + 1;
    return acc;
  }, {} as Record<CategoryKey, number>);

  // Prepare categories list
  const categoryConfigs: {
    key: CategoryKey;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    bgColor: string;
  }[] = [
    { key: 'video_cinema', label: 'Видео и Кино', icon: PlayCircle, color: '#4648d4', bgColor: 'bg-primary/10 text-primary' },
    { key: 'software_work', label: 'Софт и Работа', icon: Terminal, color: '#904900', bgColor: 'bg-orange-500/10 text-orange-700' },
    { key: 'music', label: 'Музыка', icon: Headphones, color: '#1DB954', bgColor: 'bg-green-500/10 text-green-700' },
  ];

  // Map remaining categories to 'other' if they exist in state
  const otherSum = Object.entries(categoryTotals)
    .filter(([key]) => key === 'other')
    .reduce((sum, [_, amt]) => sum + amt, 0);
  const otherCount = categoryCounts['other'] || 0;

  // Render upcoming payments (sorted by date ascending)
  const upcomingPayments = [...activeSubs]
    .sort((a, b) => new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime())
    .slice(0, 3); // top 3 upcoming

  // Historical data for Recharts BarChart (sleek, minimalist)
  // Let's dynamically calculate the last bar to match the current month's calculated total spend!
  const currentMonthValue = Math.round(totalMonthlySpend);
  const historicalChartData = [
    { name: 'Янв', value: Math.round(currentMonthValue * 0.92) },
    { name: 'Фев', value: Math.round(currentMonthValue * 0.96) },
    { name: 'Мар', value: Math.round(currentMonthValue * 0.94) },
    { name: 'Апр', value: Math.round(currentMonthValue * 0.98) },
    { name: 'Май', value: Math.round(currentMonthValue * 0.95) },
    { name: 'Июн', value: currentMonthValue, isCurrent: true },
  ];

  const getSubLogoColor = (sub: Subscription) => {
    if (sub.name.toLowerCase().includes('spotify')) return { bg: 'bg-[#1DB954]/10', text: 'text-[#1DB954]', icon: Music };
    if (sub.name.toLowerCase().includes('netflix')) return { bg: 'bg-[#E50914]/10', text: 'text-[#E50914]', icon: Film };
    if (sub.name.toLowerCase().includes('dropbox')) return { bg: 'bg-[#0061FF]/10', text: 'text-[#0061FF]', icon: Globe };
    if (sub.name.toLowerCase().includes('youtube')) return { bg: 'bg-red-500/10', text: 'text-red-500', icon: Film };
    if (sub.name.toLowerCase().includes('apple')) return { bg: 'bg-gray-800/10', text: 'text-gray-800', icon: PlayCircle };
    if (sub.name.toLowerCase().includes('adobe')) return { bg: 'bg-purple-600/10', text: 'text-purple-600', icon: Laptop };
    if (sub.name.toLowerCase().includes('chatgpt')) return { bg: 'bg-emerald-600/10', text: 'text-emerald-600', icon: Terminal };
    
    // Fallback by category
    if (sub.category === 'music') return { bg: 'bg-green-500/10', text: 'text-green-500', icon: Music };
    if (sub.category === 'video_cinema') return { bg: 'bg-indigo-500/10', text: 'text-indigo-500', icon: Film };
    if (sub.category === 'software_work') return { bg: 'bg-orange-500/10', text: 'text-orange-600', icon: Laptop };
    return { bg: 'bg-gray-500/10', text: 'text-gray-600', icon: Globe };
  };

  return (
    <div className="space-y-6" id="dashboard-view-root">
      
      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Total Spending Card (Large, cols 8) */}
        <div className="md:col-span-8 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 flex flex-col justify-between min-h-[300px] shadow-2xl transition-all duration-300">
          <div>
            <h2 className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-1">
              Общие расходы в месяц
            </h2>
            <div className="text-4xl md:text-5xl font-light font-mono text-white tracking-tighter flex items-baseline gap-2 mt-2">
              {currencySymbol}{totalMonthlySpend.toLocaleString('ru-RU', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
              <span className="font-mono text-xs text-neutral-500 font-normal tracking-wider lowercase">/ мес</span>
            </div>
            
            <div className="mt-4 flex items-center gap-3 text-xs text-[#888]">
              <span className="flex items-center gap-0.5 text-white font-mono text-[9px] uppercase border border-[#333] px-2 py-0.5 bg-neutral-900 rounded-none">
                <TrendingDown className="w-3 h-3 text-[#888] inline mr-0.5" />
                -4.2%
              </span>
              <span className="italic">по сравнению с прошлым месяцем</span>
            </div>
          </div>

          {/* Minimalist Bar Chart (Recharts) */}
          <div className="mt-6 h-36 w-full" id="spending-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={historicalChartData} margin={{ top: 20, right: 0, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#222" />
                <XAxis 
                  dataKey="name" 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontSize: 9, fill: '#666', fontFamily: 'JetBrains Mono', letterSpacing: '0.1em' }} 
                />
                <YAxis 
                  tickLine={false} 
                  axisLine={false} 
                  tick={{ fontSize: 9, fill: '#444', fontFamily: 'JetBrains Mono' }} 
                />
                <Tooltip 
                  cursor={{ fill: 'rgba(255, 255, 255, 0.02)' }}
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#0f0f0f] border border-[#333] p-2.5 rounded-none shadow-md text-[10px] font-mono">
                          <p className="text-neutral-500 uppercase tracking-widest">Расход</p>
                          <p className="text-white font-bold mt-0.5">
                            {currencySymbol}{payload[0].value.toLocaleString('ru-RU')}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="value" radius={0} barSize={32}>
                  {historicalChartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.isCurrent ? '#ffffff' : '#222222'} 
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Upcoming Payments Card (cols 4) */}
        <div className="md:col-span-4 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 flex flex-col shadow-2xl transition-all duration-300">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold">
              Предстоящие списания
            </h2>
            <button 
              id="btn-all-subscriptions"
              onClick={() => setActiveTab('subscriptions')}
              className="text-white hover:text-neutral-300 font-mono text-[9px] uppercase tracking-widest border border-[#333] px-2.5 py-1 bg-[#121212] transition-colors flex items-center gap-0.5 cursor-pointer rounded-none"
            >
              <span>Все</span>
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>

          <div className="flex flex-col gap-4 flex-1 justify-center">
            {upcomingPayments.length === 0 ? (
              <div className="text-center py-8 text-neutral-500 text-xs font-mono space-y-2 italic">
                <p>Нет предстоящих списаний</p>
                <button
                  onClick={onAddNew}
                  className="text-white underline text-[10px] uppercase tracking-widest"
                >
                  Добавить подписку
                </button>
              </div>
            ) : (
              upcomingPayments.map((sub) => {
                const logoConf = getSubLogoColor(sub);
                const SubIcon = logoConf.icon;
                return (
                  <div 
                    key={sub.id} 
                    id={`upcoming-item-${sub.id}`}
                    onClick={() => onEditSubscription(sub)}
                    className="flex items-center justify-between pb-3.5 border-b border-[#222] last:border-b-0 last:pb-0 group cursor-pointer hover:bg-neutral-900/50 rounded-none p-1.5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full border border-[#222] bg-[#121212] flex items-center justify-center text-white shrink-0">
                        <SubIcon className="w-4.5 h-4.5" />
                      </div>
                      <div className="overflow-hidden">
                        <div className="font-sans text-xs font-bold text-white truncate group-hover:text-neutral-300 transition-colors">
                          {sub.name}
                        </div>
                        <div className="font-mono text-[9px] text-[#666] mt-1 uppercase tracking-wider">
                          {formatNextBillingDate(sub.nextBillingDate)}
                        </div>
                      </div>
                    </div>
                    <div className="font-mono text-sm font-semibold text-white shrink-0 pl-2">
                      {currencySymbol}{sub.amount.toLocaleString('ru-RU')}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Categories Breakdown (cols 12) */}
        <div className="md:col-span-12 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 shadow-2xl transition-all duration-300">
          <h2 className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-6">
            Категории расходов
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {categoryConfigs.map((config) => {
              const amount = categoryTotals[config.key] || 0;
              const count = categoryCounts[config.key] || 0;
              const pct = totalMonthlySpend > 0 ? Math.round((amount / totalMonthlySpend) * 100) : 0;
              const IconComp = config.icon;

              return (
                <div 
                  key={config.key}
                  id={`category-card-${config.key}`}
                  className="p-5 bg-[#151515] border border-[#222] rounded-none transition-all duration-300 group cursor-default"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-8 h-8 rounded-full border border-[#333] bg-[#0a0a0a] flex items-center justify-center text-white shrink-0">
                      <IconComp className="w-4.5 h-4.5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-white">
                      {pct}%
                    </span>
                  </div>
                  <div className="font-serif italic text-base text-white mb-0.5">
                    {config.label}
                  </div>
                  <div className="font-mono text-[9px] text-[#666] mb-4 uppercase tracking-widest">
                    {count} {count === 1 ? 'ПОДПИСКА' : count >= 2 && count <= 4 ? 'ПОДПИСКИ' : 'ПОДПИСОК'}
                  </div>
                  <div className="w-full h-1.5 bg-[#222] rounded-none overflow-hidden">
                    <div 
                      className="h-full rounded-none transition-all duration-500 bg-white"
                      style={{ 
                        width: `${pct}%`, 
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {otherSum > 0 && (
            <div className="mt-5 p-4 bg-[#121212] rounded-none border border-dashed border-[#222] flex justify-between items-center text-[10px] font-mono text-[#888] uppercase tracking-widest">
              <span className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#444]" />
                <span>Другие категории ({otherCount} ПОДП.)</span>
              </span>
              <span className="font-bold text-white">
                {currencySymbol}{Math.round(otherSum).toLocaleString('ru-RU')}
              </span>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
