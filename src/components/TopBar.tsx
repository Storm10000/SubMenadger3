/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Bell, HelpCircle, Menu, CheckCircle2, AlertCircle } from 'lucide-react';
import { Subscription } from '../types';

interface TopBarProps {
  title: string;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  setIsOpenMobile: (open: boolean) => void;
  subscriptions: Subscription[];
}

export default function TopBar({
  title,
  searchTerm,
  setSearchTerm,
  setIsOpenMobile,
  subscriptions,
}: TopBarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showHelp, setShowHelp] = useState(false);

  // Generate real-time notifications for subscriptions that are due soon (within 3 days)
  const getNotifications = () => {
    const today = new Date('2026-07-02'); // static anchor to match metadata
    const notificationsList = [];

    for (const sub of subscriptions) {
      if (sub.status !== 'active') continue;
      const dueDate = new Date(sub.nextBillingDate);
      const timeDiff = dueDate.getTime() - today.getTime();
      const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24));

      if (dayDiff === 1) {
        notificationsList.push({
          id: `notif-${sub.id}`,
          text: `Списание по подписке ${sub.name} (₽${sub.amount}) произойдет завтра!`,
          type: 'alert' as const,
        });
      } else if (dayDiff > 1 && dayDiff <= 3) {
        notificationsList.push({
          id: `notif-${sub.id}`,
          text: `Подписка ${sub.name} (₽${sub.amount}) будет продлена через ${dayDiff} дня.`,
          type: 'info' as const,
        });
      }
    }

    if (notificationsList.length === 0) {
      notificationsList.push({
        id: 'notif-empty',
        text: 'Все подписки под контролем. Предстоящих списаний в ближайшие дни нет.',
        type: 'success' as const,
      });
    }

    return notificationsList;
  };

  const notifications = getNotifications();
  const alertCount = notifications.filter(n => n.id !== 'notif-empty').length;

  return (
    <header className="bg-[#080808]/90 backdrop-blur-md fixed top-0 right-0 left-0 md:left-64 h-16 border-b border-[#222] flex justify-between items-center px-4 md:px-10 z-30">
      
      {/* Mobile Title & Menu Toggle */}
      <div className="flex items-center gap-3">
        <button
          id="btn-mobile-menu"
          onClick={() => setIsOpenMobile(true)}
          className="md:hidden p-2 hover:bg-neutral-800 rounded-none text-white cursor-pointer"
        >
          <Menu className="w-5.5 h-5.5" />
        </button>
        <h1 className="font-serif italic font-bold text-lg md:text-xl text-white tracking-wide" id="topbar-title">
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Search Bar */}
        <div className="relative rounded-none transition-all">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500" />
          <input
            id="global-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-[#121212] border border-[#222] rounded-none text-xs md:text-sm focus:outline-none focus:border-white w-36 sm:w-48 md:w-64 text-white placeholder:text-neutral-600 transition-all duration-200 font-mono"
            placeholder="ПОИСК..."
          />
        </div>

        {/* Notifications Bell & Help */}
        <div className="flex items-center gap-1 md:gap-2 text-neutral-400 relative">
          
          {/* Notifications Button */}
          <button
            id="btn-notifications-toggle"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowHelp(false);
            }}
            className="p-2 hover:bg-neutral-900 rounded-none transition-colors hover:text-white relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            {alertCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-white rounded-full animate-pulse" />
            )}
          </button>

          {/* Help Button */}
          <button
            id="btn-help-toggle"
            onClick={() => {
              setShowHelp(!showHelp);
              setShowNotifications(false);
            }}
            className="p-2 hover:bg-neutral-900 rounded-none transition-colors hover:text-white cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
          </button>

          {/* Notifications Dropdown Drawer */}
          {showNotifications && (
            <div className="absolute right-0 top-12 w-72 sm:w-80 bg-[#0f0f0f] border border-[#222] shadow-2xl rounded-none p-4 z-50 text-xs md:text-sm text-white animate-fade-in">
              <div className="flex justify-between items-center pb-2 border-b border-[#222] mb-3 font-mono text-[10px] uppercase tracking-wider">
                <span className="font-bold">Уведомления</span>
                {alertCount > 0 && (
                  <span className="bg-white text-black text-[9px] px-2 py-0.5 font-bold uppercase tracking-widest">
                    {alertCount} ALERT
                  </span>
                )}
              </div>
              <div className="flex flex-col gap-2.5 max-h-60 overflow-y-auto pr-1">
                {notifications.map((notif) => (
                  <div
                    key={notif.id}
                    className="flex gap-2.5 items-start p-2 hover:bg-neutral-900 transition-colors"
                  >
                    {notif.type === 'alert' ? (
                      <AlertCircle className="w-4.5 h-4.5 text-white shrink-0 mt-0.5" />
                    ) : notif.type === 'info' ? (
                      <AlertCircle className="w-4.5 h-4.5 text-neutral-400 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4.5 h-4.5 text-neutral-400 shrink-0 mt-0.5" />
                    )}
                    <span className="text-[11px] md:text-xs text-neutral-400 leading-relaxed font-sans">
                      {notif.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Help Dropdown Tooltip */}
          {showHelp && (
            <div className="absolute right-0 top-12 w-64 bg-[#0f0f0f] border border-[#222] shadow-2xl rounded-none p-4 z-50 text-xs text-white animate-fade-in font-sans">
              <div className="font-mono text-[10px] uppercase tracking-widest mb-2 text-white font-bold">О приложении SubManager</div>
              <p className="text-neutral-400 leading-relaxed mb-2.5 text-xs italic">
                Это премиум-инструмент для удобного учета и контроля всех регулярных подписок.
              </p>
              <ul className="list-disc pl-4 text-neutral-400 space-y-1.5 text-[11px]">
                <li>Автоматический расчет общих трат.</li>
                <li>Календарь предстоящих списаний.</li>
                <li>Группировка по категориям с интерактивными графиками.</li>
                <li>Возможность добавлять, редактировать и отменять подписки.</li>
              </ul>
              <div className="mt-3 pt-2 border-t border-[#222] font-mono text-[9px] text-neutral-600 text-right uppercase tracking-widest">
                SYS_VER: 4.2.0 • NOMINAL
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
