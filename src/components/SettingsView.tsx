/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  User, 
  CreditCard, 
  Coins, 
  RotateCcw, 
  Download, 
  Sun, 
  Moon, 
  Globe,
  Settings,
  Shield,
  FileSpreadsheet
} from 'lucide-react';
import { UserProfile, AppSettings } from '../types';

interface SettingsViewProps {
  user: UserProfile;
  setUser: (user: UserProfile) => void;
  settings: AppSettings;
  setSettings: (settings: AppSettings) => void;
  onResetData: () => void;
  onExportData: () => void;
}

export default function SettingsView({
  user,
  setUser,
  settings,
  setSettings,
  onResetData,
  onExportData,
}: SettingsViewProps) {
  
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser({ ...user, name: e.target.value });
  };

  const handlePlanChange = (plan: string) => {
    setUser({ ...user, plan });
  };

  const handleCurrencyChange = (currency: string) => {
    setSettings({ ...settings, currency });
  };

  const handleLanguageChange = (language: 'ru' | 'en') => {
    setSettings({ ...settings, language });
  };

  return (
    <div className="space-y-6" id="settings-view-root">
      
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        
        {/* Profile Settings (cols 6) */}
        <div className="md:col-span-6 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-5">
            <User className="w-5 h-5 text-white" />
            <h3 className="font-serif italic font-bold text-sm text-white">Настройки профиля</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Имя пользователя
              </label>
              <input
                id="input-user-name"
                type="text"
                value={user.name}
                onChange={handleNameChange}
                className="w-full bg-[#121212] border border-[#222] rounded-none px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-white transition-all"
                placeholder="Введите имя..."
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Тарифный план
              </label>
              <div className="grid grid-cols-3 gap-2.5" id="plan-selection-group">
                {['Free Plan', 'Standard Plan', 'Premium Plan'].map((planOption) => (
                  <button
                    key={planOption}
                    onClick={() => handlePlanChange(planOption)}
                    className={`px-3 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest border transition-all text-center cursor-pointer ${
                      user.plan === planOption
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    {planOption === 'Free Plan' ? 'Бесплатный' : planOption === 'Standard Plan' ? 'Стандартный' : 'Премиум'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Currency & Internationalization (cols 6) */}
        <div className="md:col-span-6 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-5">
            <Coins className="w-5 h-5 text-white" />
            <h3 className="font-serif italic font-bold text-sm text-white">Валюта и Интерфейс</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Используемая валюта
              </label>
              <div className="grid grid-cols-4 gap-2" id="currency-selection-group">
                {[
                  { symbol: '₽', label: 'Рубль (₽)' },
                  { symbol: '$', label: 'Доллар ($)' },
                  { symbol: '€', label: 'Евро (€)' },
                  { symbol: '£', label: 'Фунт (£)' }
                ].map((curr) => (
                  <button
                    key={curr.symbol}
                    onClick={() => handleCurrencyChange(curr.symbol)}
                    className={`px-2 py-3 rounded-none text-[10px] font-mono uppercase tracking-widest border transition-all text-center cursor-pointer ${
                      settings.currency === curr.symbol
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    <span className="block text-xs font-extrabold mb-0.5">{curr.symbol}</span>
                    <span className="text-[8px] font-mono tracking-widest uppercase">{curr.symbol === '₽' ? 'RUB' : curr.symbol === '$' ? 'USD' : curr.symbol === '€' ? 'EUR' : 'GBP'}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-mono text-[#666] tracking-widest uppercase italic font-bold mb-2">
                Язык приложения
              </label>
              <div className="grid grid-cols-2 gap-2" id="language-selection-group">
                {[
                  { key: 'ru', label: 'Русский (RU)' },
                  { key: 'en', label: 'English (EN)' }
                ].map((lang) => (
                  <button
                    key={lang.key}
                    onClick={() => handleLanguageChange(lang.key as 'ru' | 'en')}
                    className={`px-3 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest border transition-all text-center cursor-pointer ${
                      settings.language === lang.key
                        ? 'bg-white text-black border-white font-bold'
                        : 'bg-[#121212] border-[#222] text-neutral-400 hover:bg-neutral-900 hover:text-white'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Database & File Management Utilities (cols 12) */}
        <div className="md:col-span-12 bg-[#0f0f0f] border border-[#222] rounded-[32px] p-6 shadow-2xl">
          <div className="flex items-center gap-2.5 mb-4">
            <Shield className="w-5 h-5 text-white" />
            <h3 className="font-serif italic font-bold text-sm text-white">Управление данными</h3>
          </div>
          
          <p className="text-xs text-neutral-400 leading-relaxed mb-6 italic">
            Все настройки и списки ваших подписок хранятся локально в вашем браузере (`localStorage`). Никакие конфиденциальные платежные данные никогда не отправляются на внешние серверы. Вы можете управлять базой данных с помощью следующих кнопок:
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3" id="db-action-buttons">
            <button
              onClick={onExportData}
              className="w-full sm:w-auto bg-[#121212] hover:bg-[#1a1a1a] border border-[#222] hover:border-neutral-500 text-white px-4 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Экспортировать подписки (JSON)</span>
            </button>

            <button
              onClick={() => {
                if (confirm('Вы уверены, что хотите сбросить все добавленные данные и вернуться к исходному макету? Все ваши текущие подписки будут перезаписаны.')) {
                  onResetData();
                }
              }}
              className="w-full sm:w-auto bg-[#1a0f0f] hover:bg-[#251515] border border-[#422] hover:border-[#622] text-red-400 px-4 py-2.5 rounded-none text-[10px] font-mono uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Сбросить данные к образцу</span>
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
