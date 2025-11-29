import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Pin, Lightbulb, TrendingUp, AlertCircle, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

const defaultInsights = [
  { id: 1, text: "Your spending on food delivery has increased by 25% this month. Consider setting a budget.", type: 'warning' },
  { id: 2, text: "Great job! You've maintained your credit score above 750 for 6 months straight.", type: 'success' },
  { id: 3, text: "Tip: Investing ₹5,000 monthly in index funds could grow to ₹8.5 lakhs in 10 years.", type: 'tip' },
];

const iconMap = {
  warning: AlertCircle,
  success: TrendingUp,
  tip: Lightbulb,
};

const colorMap = {
  warning: 'bg-amber-100 text-amber-700',
  success: 'bg-emerald-100 text-emerald-700',
  tip: 'bg-blue-100 text-blue-700',
};

export default function PinnedInsights({ customInsights = [] }) {
  const [insights, setInsights] = React.useState(defaultInsights);

  React.useEffect(() => {
    if (customInsights.length > 0) {
      const newInsights = customInsights.map((text, index) => ({
        id: Date.now() + index,
        text,
        type: 'tip'
      }));
      setInsights(prev => [...newInsights, ...prev].slice(0, 5));
    }
  }, [customInsights]);

  const removeInsight = (id) => {
    setInsights(prev => prev.filter(i => i.id !== id));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
      className="bg-white rounded-2xl p-6 shadow-lg shadow-slate-200/50 border border-slate-100"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-amber-100 rounded-xl flex items-center justify-center">
          <Pin className="w-5 h-5 text-amber-600" />
        </div>
        <h3 className="font-semibold text-slate-800">📌 Pinned Financial Insights</h3>
      </div>

      <div className="space-y-3">
        <AnimatePresence>
          {insights.map((insight, index) => {
            const Icon = iconMap[insight.type];
            return (
              <motion.div
                key={insight.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20, height: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group flex items-start gap-3 p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors"
              >
                <div className={w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${colorMap[insight.type]}}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-sm text-slate-600 leading-relaxed flex-1">{insight.text}</p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeInsight(insight.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-6 h-6 text-slate-400 hover:text-slate-600"
                >
                  <X className="w-3 h-3" />
                </Button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}