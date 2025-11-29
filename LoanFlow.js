import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowLeft, 
  Phone, 
  FileText, 
  CreditCard, 
  Building2, 
  Receipt, 
  IndianRupee,
  Loader2,
  Check,
  X,
  Download,
  Upload
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';

export default function LoanFlow({ onBack }) {
  const [formData, setFormData] = useState({
    phone: '',
    salarySlip: '',
    idProof: '',
    cashflow: '',
    existingLoans: '',
    amount: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState(null); // { approved: boolean, message: string }

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    try {
      const response = await fetch('https://workflow.ccbp.in/webhook-test/aura-start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: formData.phone,
          salarySlip: formData.salarySlip,
          idProof: formData.idProof,
          cashflow: formData.cashflow,
          existingLoans: formData.existingLoans,
          amount: formData.amount
        })
      });
      const data = await response.json();
      
      const amount = parseFloat(formData.amount);
      
      // Use response data or determine locally
      const approved = data.approved !== undefined ? data.approved : (amount <= 500000);
      
      setResult({
        approved,
        message: data.message || (approved 
          ? Congratulations! Your loan of ₹${amount.toLocaleString('en-IN')} has been approved.
          : 'We regret to inform you that your loan application has been declined based on our eligibility criteria.'),
        loanId: data.loanId || (approved ? LN${Date.now()} : null),
        interestRate: data.interestRate || (approved ? '10.5%' : null),
        tenure: data.tenure || (approved ? '36 months' : null),
        emi: data.emi || (approved ? Math.round(amount / 36 * 1.105) : null),
        ...data
      });
    } catch (error) {
      console.error(error);
      // Fallback: Local decision
      const amount = parseFloat(formData.amount);
      const existingLoans = parseFloat(formData.existingLoans) || 0;
      const approved = amount <= 500000 && existingLoans < 200000;
      
      setResult({
        approved,
        message: approved 
          ? Congratulations! Your loan of ₹${amount.toLocaleString('en-IN')} has been approved.
          : 'We regret to inform you that your loan application has been declined based on our eligibility criteria.',
        loanId: approved ? LN${Date.now()} : null,
        interestRate: approved ? '10.5%' : null,
        tenure: approved ? '36 months' : null,
        emi: approved ? Math.round(amount / 36 * 1.105) : null
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetFlow = () => {
    setFormData({
      phone: '',
      salarySlip: '',
      idProof: '',
      cashflow: '',
      existingLoans: '',
      amount: ''
    });
    setResult(null);
  };

  const isFormValid = formData.phone && formData.salarySlip && formData.idProof && 
                      formData.cashflow && formData.amount;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button 
          variant="ghost" 
          onClick={result ? resetFlow : onBack}
          className="text-slate-600 hover:text-indigo-600"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {result ? 'Apply Again' : 'Back'}
        </Button>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Loan Application</h2>
          <p className="text-sm text-slate-500">Quick and easy loan approval</p>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {!result ? (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="p-6 bg-white border-slate-200">
              <div className="space-y-5">
                {/* Phone Number */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <Phone className="w-4 h-4 text-slate-400" />
                    Phone Number
                  </Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="h-12 rounded-xl border-slate-200 focus:border-indigo-500"
                  />
                </div>

                {/* Salary Slip */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-400" />
                    Salary Slip
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.salarySlip}
                      onChange={(e) => handleChange('salarySlip', e.target.value)}
                      placeholder="Enter monthly salary or upload document"
                      className="h-12 rounded-xl border-slate-200 focus:border-indigo-500"
                    />
                    <Button 
                      variant="outline" 
                      className="h-12 px-4 rounded-xl border-slate-200"
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* ID Proof */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-slate-400" />
                    ID Proof
                  </Label>
                  <div className="flex gap-2">
                    <Input
                      value={formData.idProof}
                      onChange={(e) => handleChange('idProof', e.target.value)}
                      placeholder="Aadhar / PAN / Passport Number"
                      className="h-12 rounded-xl border-slate-200 focus:border-indigo-500"
                    />
                    <Button 
                      variant="outline" 
                      className="h-12 px-4 rounded-xl border-slate-200"
                    >
                      <Upload className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Bank Cashflow */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-slate-400" />
                    Bank Cashflow (Monthly)
                  </Label>
                  <Textarea
                    value={formData.cashflow}
                    onChange={(e) => handleChange('cashflow', e.target.value)}
                    placeholder="Describe your monthly income and expenses"
                    className="rounded-xl border-slate-200 focus:border-indigo-500 min-h-[80px]"
                  />
                </div>

                {/* Existing Loans */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <Receipt className="w-4 h-4 text-slate-400" />
                    Existing Loans (₹)
                  </Label>
                  <Input
                    type="number"
                    value={formData.existingLoans}
                    onChange={(e) => handleChange('existingLoans', e.target.value)}
                    placeholder="0"
                    className="h-12 rounded-xl border-slate-200 focus:border-indigo-500"
                  />
                </div>

                {/* Loan Amount */}
                <div className="space-y-2">
                  <Label className="text-slate-700 flex items-center gap-2">
                    <IndianRupee className="w-4 h-4 text-slate-400" />
                    Loan Amount Required (₹)
                  </Label>
                  <Input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleChange('amount', e.target.value)}
                    placeholder="100000"
                    className="h-12 rounded-xl border-slate-200 focus:border-indigo-500"
                  />
                </div>

                <Button
                  onClick={handleSubmit}
                  disabled={!isFormValid || isSubmitting}
                  className="w-full h-12 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-base mt-4"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processing Application...
                    </>
                  ) : (
                    'Apply for Loan'
                  )}
                </Button>
              </div>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
          >
            <Card className="p-6 bg-white border-slate-200">
              <div className="text-center mb-6">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  result.approved ? 'bg-emerald-100' : 'bg-red-100'
                }`}>
                  {result.approved ? (
                    <Check className="w-10 h-10 text-emerald-600" />
                  ) : (
                    <X className="w-10 h-10 text-red-600" />
                  )}
                </div>
                <h3 className={text-xl font-bold ${result.approved ? 'text-emerald-700' : 'text-red-700'}}>
                  {result.approved ? 'Loan Approved!' : 'Application Declined'}
                </h3>
                <p className="text-slate-500 mt-2">{result.message}</p>
              </div>

              {result.approved && (
                <div className="bg-emerald-50 rounded-xl p-5 space-y-3 mb-6">
                  <div className="flex items-center justify-between pb-3 border-b border-emerald-200">
                    <span className="text-emerald-700">Loan ID</span>
                    <span className="font-mono font-medium text-emerald-800">{result.loanId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-700">Amount</span>
                    <span className="font-semibold text-emerald-800">
                      ₹{parseFloat(formData.amount).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-700">Interest Rate</span>
                    <span className="font-medium text-emerald-800">{result.interestRate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-emerald-700">Tenure</span>
                    <span className="font-medium text-emerald-800">{result.tenure}</span>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-emerald-200">
                    <span className="font-semibold text-emerald-800">Monthly EMI</span>
                    <span className="font-bold text-lg text-emerald-700">
                      ₹{result.emi?.toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                {result.approved && (
                  <Button
                    className="flex-1 h-12 bg-emerald-600 hover:bg-emerald-700 rounded-xl"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF
                  </Button>
                )}
                <Button
                  onClick={resetFlow}
                  variant="outline"
                  className={h-12 rounded-xl ${result.approved ? 'flex-1' : 'w-full'}}
                >
                  {result.approved ? 'Apply Another' : 'Try Again'}
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}