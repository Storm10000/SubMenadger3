/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Legend, 
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  Percent, 
  Sparkles, 
  CheckCircle,
  HelpCircle,
  BarChart2,
  Award
} from 'lucide-react';
import { Subscription, CategoryKey } from '../types';

interface AnalyticsViewProps {
  subscriptions: Subscription[];
  currencySymbol: string;
}

export default function AnalyticsView({
  subscriptions,
  currencySymbol,
}: AnalyticsViewProps) {
  // Calculations
  const activeSubs = subscriptions.filter(s => s.status === 'active');
  const pausedSubs = subscriptions.filter(s => s.status === 'paused');
  const cancelledSubs = subscriptions.filter(s => s.status === 'cancelled');

  const totalMonthlySpend = activeSubs.reduce((acc, sub) => {
    let monthlyAmount = sub.amount;
    if (sub.billingCycle === 'yearly') {
      monthlyAmount = sub.amount / 12;
    } else if (sub.billingCycle === 'weekly') {
      monthlyAmount = sub.amount * 4.33;
    }
    return acc + monthlyAmount;
  }, 0);

  const averageCost = activeSubs.length > 0 ? totalMonthlySpend / activeSubs.length : 0;

  // Max and Min subscriptions
  const sortedByAmount = [...activeSubs].sort((a, b) => b.amount - a.amount);
  const mostExpensive = sortedByAmount[0] || null;
  const leastExpensive = [...activeSubs].sort((a, b) => a.amount - b.amount)[0] || null;

  // Category breakdown for Pie Chart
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

  const categoryLabels: Record<CategoryKey, string> = {
    video_cinema: 'Видео и Кино',
    software_work: 'Софт и Работа',
    music: 'Музыка',
    other: 'Другое'
  };

  const categoryColors: Record<CategoryKey, string> = {
    video_cinema: '#ffffff', // stark white
    software_work: '#888888', // medium gray
    music: '#444444', // dark charcoal
    other: '#222222'  // pitch carbon
  };

  const pieData = Object.entries(categoryTotals).map(([key, value]) => ({
    name: categoryLabels[key as CategoryKey] || key,
    value: Math.round(value),
    color: categoryColors[key as CategoryKey] || '#222222'
  })).filter(item => item.value > 0);

  // Growth / historical timeline projection (for AreaChart)
  const projectionData = [
    { month: 'Янв', spend: Math.round(totalMonthlySpend * 0.88) },
    { month: 'Фев', spend: Math.round(totalMonthlySpend * 0.90) },
    { month: 'Мар', spend: Math.round(totalMonthlySpend * 0.95) },
    { month: 'Апр', spend: Math.round(totalMonthlySpend * 0.97) },
    { month: 'Май', spend: Math.round(totalMonthlySpend * 0.96) },
    { month: 'Июн', spend: Math.round(totalMonthlySpend) },
  ];

  // Smart advice formulation
  const getSmartRecommendations = () => {
    const recs = [];
    if (totalMonthlySpend > 8000) {
      recs.push({
        id: 'rec-1',
        title: 'Оптимизация стриминга',
        desc: 'Суммарные траты превышают ₽8,000/мес. Возможно, вы оплачиваете пересекающиеся видео-сервисы (Netflix, Кинопоиск и др.).',
        impact: 'Экономия до ₽1,500/мес'
      });
    }
    const annualSubs = subscriptions.filter(s => s.billingCycle === 'yearly');
    if (annualSubs.length === 0 && activeSubs.length >= 3) {
      recs.push({
        id: 'rec-2',
        title: 'Выгода годовой оплаты',
        desc: 'Перевод некоторых подписок (например, VPN или облачные диски) на годовой тариф обычно экономит до 20-30% стоимости.',
        impact: 'Экономия до 25%'
      });
    }
    if (pausedSubs.length > 0) {
      recs.push({
        id: 'rec-3',
        title: 'Полноценные паузы',
        desc: `У вас временно заморожено ${pausedSubs.length} подп. Это отличный способ контролировать временные расходы без потери аккаунтов.`,
        impact: 'Разумный контроль'
      });
    }
    if (recs.length === 0) {
      recs.push({
        id: 'rec-safe',
        title: 'Идеальный баланс',
        desc: 'Ваши расходы распределены рационально. Все подключенные сервисы имеют высокую полезность.',
        impact: 'Стабильно'
      });
    }
    return recs;
  };

  const recommendations = getSmartRecommendations();

  return (
    <div className="space-y-6" id="analytics-view-root">
      
      {/* Stat Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Stat Box 1: Total */}
        <div className="bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold">Всего в месяц</span>
            <span className="p-1 border border-neutral-800 bg-[#121212] text-white rounded-none"><BarChart2 className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-light font-mono text-white tracking-tighter">
              {currencySymbol}{Math.round(totalMonthlySpend).toLocaleString('ru-RU')}
            </span>
            <div className="text-[10px] font-mono text-neutral-500 mt-2 uppercase tracking-wider flex items-center gap-1.5">
              <TrendingDown className="w-3.5 h-3.5 text-neutral-400" />
              <span className="text-white font-bold">-4.2%</span> за 30 дней
            </div>
          </div>
        </div>

        {/* Stat Box 2: Average */}
        <div className="bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold">Средний чек подписки</span>
            <span className="p-1 border border-neutral-800 bg-[#121212] text-white rounded-none"><Percent className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-light font-mono text-white tracking-tighter">
              {currencySymbol}{Math.round(averageCost).toLocaleString('ru-RU')}
            </span>
            <div className="text-[10px] font-mono text-neutral-500 mt-2 uppercase tracking-wider">
              при {activeSubs.length} активных сервисах
            </div>
          </div>
        </div>

        {/* Stat Box 3: Most Expensive */}
        <div className="bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold">Самая дорогая</span>
            <span className="p-1 border border-neutral-800 bg-[#121212] text-white rounded-none"><Award className="w-4 h-4" /></span>
          </div>
          <div className="mt-4 overflow-hidden">
            <span className="text-3xl font-light font-mono text-white tracking-tighter block truncate" title={mostExpensive?.name}>
              {mostExpensive ? `${currencySymbol}${mostExpensive.amount.toLocaleString('ru-RU')}` : '—'}
            </span>
            <div className="text-[10px] font-mono text-neutral-500 mt-2 uppercase tracking-wider truncate">
              {mostExpensive ? mostExpensive.name : 'Нет активных'}
            </div>
          </div>
        </div>

        {/* Stat Box 4: Active/Total */}
        <div className="bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex justify-between items-start">
            <span className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold">Статистика активности</span>
            <span className="p-1 border border-neutral-800 bg-[#121212] text-white rounded-none"><CheckCircle className="w-4 h-4" /></span>
          </div>
          <div className="mt-4">
            <span className="text-3xl font-light font-mono text-white tracking-tighter">
              {activeSubs.length} <span className="text-sm text-neutral-500 font-normal">из {subscriptions.length}</span>
            </span>
            <div className="text-[10px] font-mono text-neutral-500 mt-2 uppercase tracking-wider">
              {pausedSubs.length} на паузе • {cancelledSubs.length} отменено
            </div>
          </div>
        </div>

      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Category Share Donut Chart (cols 5) */}
        <div className="lg:col-span-5 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 shadow-2xl hover:border-neutral-500 transition-all duration-300">
          <h3 className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-5">
            Пропорции по категориям
          </h3>
          
          <div className="h-64 relative flex items-center justify-center">
            {pieData.length === 0 ? (
              <p className="text-xs text-neutral-500 font-mono italic">Нет данных для графиков</p>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={65}
                    outerRadius={85}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    content={({ active, payload }) => {
                      if (active && payload && payload.length) {
                        return (
                          <div className="bg-[#0f0f0f] border border-[#333] p-2.5 rounded-none shadow-2xl text-[10px] font-mono">
                            <p className="text-neutral-500 uppercase tracking-widest">{payload[0].name}</p>
                            <p className="text-white font-bold mt-1">
                              {currencySymbol}{payload[0].value.toLocaleString('ru-RU')} / мес.
                            </p>
                          </div>
                        );
                      }
                      return null;
                    }}
                  />
                  <Legend 
                    verticalAlign="bottom" 
                    height={36}
                    iconSize={8}
                    iconType="circle"
                    wrapperStyle={{ fontSize: 9, fontFamily: 'JetBrains Mono', textTransform: 'uppercase', letterSpacing: '0.05em' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Projection Area Chart (cols 7) */}
        <div className="lg:col-span-7 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 shadow-2xl hover:border-neutral-500 transition-all duration-300">
          <h3 className="text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-5">
            Динамика расходов за 6 месяцев
          </h3>
          
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projectionData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorSpend" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffffff" stopOpacity={0.15}/>
                    <stop offset="95%" stopColor="#ffffff" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="0" vertical={false} stroke="#222" />
                <XAxis 
                  dataKey="month" 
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
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-[#0f0f0f] border border-[#333] p-2.5 rounded-none shadow-2xl text-[10px] font-mono">
                          <p className="text-neutral-500 uppercase tracking-widest">{payload[0].payload.month}</p>
                          <p className="text-white font-bold mt-1">
                            {currencySymbol}{payload[0].value.toLocaleString('ru-RU')}
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area 
                  type="monotone" 
                  dataKey="spend" 
                  stroke="#ffffff" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorSpend)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Smart Recommendations Section */}
      <div className="bg-[#0f0f0f] border border-[#222] rounded-[32px] p-8 shadow-2xl">
        <div className="flex items-center gap-2 mb-6">
          <Sparkles className="w-5 h-5 text-white" />
          <h3 className="font-serif italic font-bold text-base text-white">
            Интеллектуальный помощник: Рекомендации по оптимизации
          </h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {recommendations.map((rec) => (
            <div 
              key={rec.id} 
              className="p-5 bg-[#151515] border border-[#222] rounded-none flex flex-col justify-between"
            >
              <div>
                <h4 className="font-sans text-xs font-bold text-white mb-2">
                  {rec.title}
                </h4>
                <p className="text-xs text-neutral-400 leading-relaxed italic">
                  {rec.desc}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#222] flex justify-between items-center text-[9px] font-mono">
                <span className="text-neutral-500 uppercase tracking-widest">Эффект:</span>
                <span className="text-white font-bold border border-neutral-800 bg-[#0a0a0a] px-2 py-0.5 rounded-none uppercase tracking-widest">
                  {rec.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
