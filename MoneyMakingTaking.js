import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Home as HomeIcon, Wallet, Sparkles, Bell, Bot, TrendingUp, Banknote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { createPageUrl } from '@/utils';
import StocksFlow from '@/components/money/StocksFlow';
import LoanFlow from '@/components/money/LoanFlow';

export default function MoneyMakingTaking() {
  const [activeFlow, setActiveFlow] = useState(null); // null, 'stocks', 'loan'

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
                <Button variant="ghost" className="text-indigo-600 bg-indigo-50 gap-2">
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
      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          {!activeFlow ? (
            <motion.div
              key="main"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Master Agent Card */}
              <Card className="p-8 bg-white border-slate-200 shadow-xl shadow-slate-200/50">
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-300/30"
                  >
                    <Bot className="w-10 h-10 text-white" />
                  </motion.div>
                  <h1 className="text-2xl font-bold text-slate-800 mb-2">
                    🤖 Master Agent
                  </h1>
                  <p className="text-slate-500 text-lg mb-8">
                    "What would you like to do?"
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => setActiveFlow('loan')}
                        className="w-full h-20 bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 rounded-xl text-lg font-semibold shadow-lg shadow-orange-200/50 flex items-center justify-center gap-3"
                      >
                        <Banknote className="w-6 h-6" />
                        Loan
                      </Button>
                    </motion.div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        onClick={() => setActiveFlow('stocks')}
                        className="w-full h-20 bg-gradient-to-br from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 rounded-xl text-lg font-semibold shadow-lg shadow-emerald-200/50 flex items-center justify-center gap-3"
                      >
                        <TrendingUp className="w-6 h-6" />
                        Stocks
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </Card>

              {/* Info Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Card className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Banknote className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-amber-800 mb-1">Personal Loans</h3>
                      <p className="text-sm text-amber-700/70">Quick approval with competitive interest rates starting from 10.5%</p>
                    </div>
                  </div>
                </Card>

                <Card className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-200/50">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <TrendingUp className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-emerald-800 mb-1">Smart Investing</h3>
                      <p className="text-sm text-emerald-700/70">AI-powered stock recommendations based on your budget</p>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          ) : activeFlow === 'stocks' ? (
            <motion.div
              key="stocks"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <StocksFlow onBack={() => setActiveFlow(null)} />
            </motion.div>
          ) : (
            <motion.div
              key="loan"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <LoanFlow onBack={() => setActiveFlow(null)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}