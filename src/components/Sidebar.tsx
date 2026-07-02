/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  Receipt, 
  BarChart3, 
  Settings as SettingsIcon, 
  Plus,
  Tv
} from 'lucide-react';
import { UserProfile } from '../types';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  user: UserProfile;
  onAddNew: () => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  user,
  onAddNew,
  isOpenMobile,
  setIsOpenMobile,
}: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Дашборд', labelEn: 'Dashboard', icon: LayoutDashboard },
    { id: 'subscriptions', label: 'Подписки', labelEn: 'Subscriptions', icon: Receipt },
    { id: 'analytics', label: 'Аналитика', labelEn: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Настройки', labelEn: 'Settings', icon: SettingsIcon },
  ];

  const handleNavClick = (id: string) => {
    setActiveTab(id);
    setIsOpenMobile(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full py-6">
      {/* Brand Logo */}
      <div className="px-6 mb-8 flex items-center gap-3">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black font-bold font-sans text-sm shrink-0">
          S
        </div>
        <div>
          <span className="font-sans text-base font-bold tracking-[0.15em] uppercase italic text-white block">
            SubManager
          </span>
          <span className="block text-[8px] text-neutral-500 font-mono tracking-wider uppercase -mt-0.5">
            SYS.LOG: ACTIVE
          </span>
        </div>
      </div>

      {/* Navigation List */}
      <ul className="flex-1 flex flex-col gap-1 px-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <li key={item.id}>
              <button
                id={`sidebar-tab-${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-none transition-all duration-200 text-left font-mono uppercase tracking-widest text-[11px] cursor-pointer ${
                  isActive
                    ? 'text-white bg-neutral-900 border-l-2 border-white font-bold'
                    : 'text-neutral-500 hover:text-white hover:bg-neutral-900/50'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* User profile & Action button */}
      <div className="px-5 mt-auto pt-6 border-t border-[#222]">
        <div className="flex items-center gap-3 mb-5">
          <img
            id="user-avatar"
            alt="User profile photo"
            referrerPolicy="no-referrer"
            className="w-10 h-10 rounded-full object-cover border border-neutral-800 shadow-sm"
            src={user.avatarUrl}
          />
          <div className="overflow-hidden">
            <div className="font-mono font-medium text-xs text-[#e0e0e0] truncate" id="user-profile-name">{user.name}</div>
            <div className="font-mono text-[8px] text-neutral-400 bg-neutral-900 border border-neutral-800 px-2 py-0.5 rounded-none inline-block font-bold mt-1 uppercase tracking-widest">
              {user.plan}
            </div>
          </div>
        </div>
        
        <button
          id="btn-add-new-sidebar"
          onClick={onAddNew}
          className="w-full bg-white hover:bg-neutral-200 text-black py-3 px-4 rounded-none font-mono text-[10px] font-bold uppercase tracking-widest transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer active:scale-98"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Добавить</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (visible md+) */}
      <aside className="hidden md:block bg-surface-container-lowest h-screen w-64 fixed left-0 top-0 border-r border-outline-variant flex flex-col h-full z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isOpenMobile && (
        <div 
          className="md:hidden fixed inset-0 bg-black/40 backdrop-blur-xs z-40 transition-opacity"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      {/* Mobile Drawer Panel */}
      <aside 
        className={`md:hidden fixed top-0 bottom-0 left-0 w-64 bg-surface-container-lowest border-r border-outline-variant z-50 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {sidebarContent}
      </aside>
    </>
  );
}
