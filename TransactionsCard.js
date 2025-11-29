import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, MoreHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';

const transactions = [
  { id: 1, name: 'Zomato', amount: 450, type: 'debit', icon: '🍕', color: 'bg-red-100' },
  { id: 2, name: 'Amazon', amount: 2300, type: 'debit', icon: '📦', color: 'bg-orange-100' },
  { id: 3, name: 'Uber', amount: 250, type: 'debit', icon: '🚗', color: 'bg-slate-100' },
];

export default function TransactionsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-100"
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-slate-800">Recent Transactions</h3>
        <Button variant="ghost" size="icon" className="text-slate-400 hover:text-slate-600">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      <div className="space-y-4">
        {transactions.map((transaction, index) => (
          <motion.div
            key={transaction.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.1 }}
            className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={w-12 h-12 ${transaction.color} rounded-xl flex items-center justify-center text-xl}>
                {transaction.icon}
              </div>
              <div>
                <p className="font-medium text-slate-800">{transaction.name}</p>
                <p className="text-sm text-slate-400">Today</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-slate-800">
                -₹{transaction.amount.toLocaleString('en-IN')}
              </span>
              <div className="w-6 h-6 bg-red-100 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-3 h-3 text-red-600" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <Button 
        variant="ghost" 
        className="w-full mt-4 text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50"
      >
        View All Transactions
      </Button>
    </motion.div>
  );
}