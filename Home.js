import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home as HomeIcon, Wallet, Sparkles, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import CreditScoreCard from '@/components/dashboard/CreditScoreCard';
import BankBalanceCard from '@/components/dashboard/BankBalanceCard';
import TransactionsCard from '@/components/dashboard/TransactionsCard';
import AIAssistant from '@/components/dashboard/AIAssistant';
import PinnedInsights from '@/components/dashboard/PinnedInsights';

export default function Home() {
  const [customInsights, setCustomInsights] = useState([]);

  const handleNewInsight = (insight) => {
    setCustomInsights(prev => [insight, ...prev]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                AURA
              </span>
            </div>

            {/* Nav Links */}
            <div className="flex items-center gap-2">
              <Link to={createPageUrl('Home')}>
                <Button variant="ghost" className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 gap-2">
                  <HomeIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">Home</span>
                </Button>
              </Link>
              <Link to={createPageUrl('MoneyMakingTaking')}>
                <Button variant="ghost" className="text-slate-600 hover:text-indigo-600 hover:bg-indigo-50 gap-2">
                  <Wallet className="w-4 h-4" />
                  <span className="hidden sm:inline">Money Making or Taking</span>
                </Button>
              </Link>
              <Button variant="ghost" size="icon" className="text-slate-400 hover:text-indigo-600">
                <Bell className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
            Good morning! 👋
          </h1>
          <p className="text-slate-500 mt-1">Here's your financial overview</p>
        </motion.div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Stats */}
          <div className="lg:col-span-2 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <CreditScoreCard />
              <BankBalanceCard />
            </div>
            <TransactionsCard />
          </div>

          {/* Right Column - AI & Insights */}
          <div className="space-y-6">
            <AIAssistant onNewInsight={handleNewInsight} />
            <PinnedInsights customInsights={customInsights} />
          </div>
        </div>
      </main>
    </div>
  );
}