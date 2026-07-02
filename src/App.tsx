/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import DashboardView from './components/DashboardView';
import SubscriptionsView from './components/SubscriptionsView';
import AnalyticsView from './components/AnalyticsView';
import SettingsView from './components/SettingsView';
import SubscriptionModal from './components/SubscriptionModal';

import { Subscription, UserProfile, AppSettings } from './types';
import { INITIAL_SUBSCRIPTIONS } from './initialData';

const STORAGE_KEYS = {
  SUBSCRIPTIONS: 'submanager_subscriptions',
  USER_PROFILE: 'submanager_user_profile',
  SETTINGS: 'submanager_settings',
};

export default function App() {
  // 1. Core State
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [searchTerm, setSearchTerm] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // User Profile
  const [user, setUser] = useState<UserProfile>({
    name: 'Alexey V.',
    plan: 'Premium Plan',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCR0N-9UC7i5sDrRZhAmYFxktKwmN6scyKznVAAJAA8lucBoUHUhTg7y4CXudK9XO1PeamufH9JXaam_uHFGX85i880v37EtcJbBm57SWBEnz1aB9hjXRGsPnq0ESVIMoU0U-jNeMcHY2t7g8Soav7oIQkgkp_FU4NZRj8H17lvp-Vn_d7k7G4leyfDAdz2mu85Kv1INDyf4YaquBE0lnfKfTq2ArIKmLXhOaW5NxbGJigduNDxziLjl-bvdKLGeZkvh_mVsQc-h7ww',
  });

  // App Settings
  const [settings, setSettings] = useState<AppSettings>({
    currency: '₽',
    language: 'ru',
    theme: 'light',
  });

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState<Subscription | null>(null);

  // 2. Load from localStorage on Mount
  useEffect(() => {
    const cachedSubs = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTIONS);
    if (cachedSubs) {
      try {
        setSubscriptions(JSON.parse(cachedSubs));
      } catch (e) {
        setSubscriptions(INITIAL_SUBSCRIPTIONS);
      }
    } else {
      setSubscriptions(INITIAL_SUBSCRIPTIONS);
      localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(INITIAL_SUBSCRIPTIONS));
    }

    const cachedUser = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (cachedUser) {
      try { setUser(JSON.parse(cachedUser)); } catch (e) {}
    }

    const cachedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    if (cachedSettings) {
      try { setSettings(JSON.parse(cachedSettings)); } catch (e) {}
    }
  }, []);

  // 3. Persist State updates
  const updateSubscriptions = (newSubs: Subscription[]) => {
    setSubscriptions(newSubs);
    localStorage.setItem(STORAGE_KEYS.SUBSCRIPTIONS, JSON.stringify(newSubs));
  };

  const updateUserProfile = (newUser: UserProfile) => {
    setUser(newUser);
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(newUser));
  };

  const updateSettings = (newSettings: AppSettings) => {
    setSettings(newSettings);
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(newSettings));
  };

  // 4. Action Handlers
  const handleAddNew = () => {
    setEditingSubscription(null);
    setIsModalOpen(true);
  };

  const handleEditSubscription = (sub: Subscription) => {
    setEditingSubscription(sub);
    setIsModalOpen(true);
  };

  const handleSaveSubscription = (savedSub: Subscription) => {
    const exists = subscriptions.some(s => s.id === savedSub.id);
    let updated: Subscription[];
    
    if (exists) {
      updated = subscriptions.map(s => s.id === savedSub.id ? savedSub : s);
    } else {
      updated = [savedSub, ...subscriptions];
    }
    
    updateSubscriptions(updated);
  };

  const handleDeleteSubscription = (id: string) => {
    const updated = subscriptions.filter(s => s.id !== id);
    updateSubscriptions(updated);
  };

  const handleToggleStatus = (id: string) => {
    const updated = subscriptions.map(s => {
      if (s.id === id) {
        const nextStatus: 'active' | 'paused' | 'cancelled' = 
          s.status === 'active' ? 'paused' : 'active';
        return { ...s, status: nextStatus };
      }
      return s;
    });
    updateSubscriptions(updated);
  };

  const handleResetData = () => {
    updateSubscriptions(INITIAL_SUBSCRIPTIONS);
  };

  const handleExportData = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(subscriptions, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `submanager_export_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Get localized header titles
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Дашборд';
      case 'subscriptions': return 'Мои подписки';
      case 'analytics': return 'Аналитика';
      case 'settings': return 'Настройки';
      default: return 'SubManager';
    }
  };

  return (
    <div className="min-h-screen bg-background text-on-surface antialiased flex" id="app-root">
      
      {/* 1. Sidebar Navigation Component */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onAddNew={handleAddNew}
        isOpenMobile={isMobileMenuOpen}
        setIsOpenMobile={setIsMobileMenuOpen}
      />

      {/* 2. Primary Page Content Container */}
      <div className="flex-1 flex flex-col min-w-0 md:ml-64">
        
        {/* Top App Bar Header */}
        <TopBar
          title={getTabTitle()}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          setIsOpenMobile={setIsMobileMenuOpen}
          subscriptions={subscriptions}
        />

        {/* Dynamic Main Stage Grid */}
        <main className="flex-1 pt-24 px-4 md:px-10 pb-16 max-w-[1280px] w-full mx-auto" id="main-content-canvas">
          
          {activeTab === 'dashboard' && (
            <DashboardView
              subscriptions={subscriptions}
              setActiveTab={setActiveTab}
              onEditSubscription={handleEditSubscription}
              onAddNew={handleAddNew}
              currencySymbol={settings.currency}
            />
          )}

          {activeTab === 'subscriptions' && (
            <SubscriptionsView
              subscriptions={subscriptions}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              onEditSubscription={handleEditSubscription}
              onDeleteSubscription={handleDeleteSubscription}
              onToggleStatus={handleToggleStatus}
              onAddNew={handleAddNew}
              currencySymbol={settings.currency}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsView
              subscriptions={subscriptions}
              currencySymbol={settings.currency}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView
              user={user}
              setUser={updateUserProfile}
              settings={settings}
              setSettings={updateSettings}
              onResetData={handleResetData}
              onExportData={handleExportData}
            />
          )}

        </main>

      </div>

      {/* 3. Subscription Creation/Edition Dialog Modal */}
      <SubscriptionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveSubscription}
        editingSubscription={editingSubscription}
        currencySymbol={settings.currency}
      />

    </div>
  );
}
