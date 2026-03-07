import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle, 
  IndianRupee, 
  Briefcase, 
  GraduationCap, 
  User 
} from 'lucide-react';

interface EligibilityProps {
  onBack: () => void;
  onApply: (data?: any) => void;
  config: {
    minIncome: number;
    maxEmiRatio: number;
  };
}

export const LoanEligibility: React.FC<EligibilityProps> = ({ onBack, onApply, config }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    employmentType: 'Salaried',
    monthlyIncome: '',
    existingEmi: '',
    loanType: 'Personal Loan'
  });
  const [result, setResult] = useState<any>(null);

  const calculateEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const income = parseFloat(formData.monthlyIncome);
    const emi = parseFloat(formData.existingEmi) || 0;
    
    // Use dynamic logic from config
    const maxEmi = (income * config.maxEmiRatio) - emi;
    const eligibleAmount = maxEmi > 0 ? maxEmi * 60 : 0; // Approx 5 years tenure

    setResult({
      amount: eligibleAmount > 0 ? eligibleAmount : 0,
      isEligible: eligibleAmount > 100000 && income >= config.minIncome
    });
    setStep(2);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-100/30 to-transparent rounded-l-[100px] hidden lg:block"></div>
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-vibrant-purple/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-3xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <button onClick={onBack} className="text-gray-400 font-bold hover:text-infincred-blue flex items-center gap-2 transition-colors">
            <ArrowRight className="w-5 h-5 rotate-180" /> Back to Home
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 vibrant-gradient rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
              <span className="text-white font-black text-xl">If</span>
            </div>
            <span className="text-2xl font-black text-gray-900 tracking-tighter">InfinCred</span>
          </div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white overflow-hidden relative z-10"
        >
          <div className="p-8 md:p-12">
            {step === 1 ? (
              <>
                <div className="text-center mb-10">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">Check Your Eligibility</h2>
                  <p className="text-gray-500">Get an instant estimate of the loan amount you can borrow.</p>
                </div>

                <form onSubmit={calculateEligibility} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Employment Type</label>
                      <div className="grid grid-cols-2 gap-4">
                        {['Salaried', 'Self-Employed'].map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setFormData({ ...formData, employmentType: type })}
                            className={`py-3 px-4 rounded-xl border-2 font-bold transition-all ${
                              formData.employmentType === type 
                                ? 'border-infincred-blue bg-blue-50 text-infincred-blue' 
                                : 'border-gray-100 text-gray-500 hover:border-gray-200'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Loan Type</label>
                      <select 
                        value={formData.loanType}
                        onChange={(e) => setFormData({ ...formData, loanType: e.target.value })}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20"
                      >
                        <option>Personal Loan</option>
                        <option>Student Loan</option>
                        <option>Business Loan</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Monthly Net Income (₹)</label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                          type="number" 
                          required
                          value={formData.monthlyIncome}
                          onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20"
                          placeholder="e.g. 50000"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2">Existing Monthly EMIs (₹)</label>
                      <div className="relative">
                        <IndianRupee className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input 
                          type="number" 
                          value={formData.existingEmi}
                          onChange={(e) => setFormData({ ...formData, existingEmi: e.target.value })}
                          className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20"
                          placeholder="e.g. 5000"
                        />
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full py-4 text-lg flex items-center justify-center gap-2">
                    Check Eligibility <ArrowRight className="w-5 h-5" />
                  </button>
                </form>
              </>
            ) : (
              <div className="text-center">
                {result.isEligible ? (
                  <>
                    <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">Great News!</h2>
                    <p className="text-gray-500 mb-8">You are eligible for a loan up to</p>
                    <div className="text-6xl font-black text-infincred-blue mb-10 tracking-tight">
                      ₹{Math.round(result.amount).toLocaleString()}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                      <div className="p-6 bg-blue-50 rounded-[2rem] border border-blue-100">
                        <p className="text-xs text-blue-600 uppercase font-black tracking-widest mb-1">Max EMI</p>
                        <p className="text-2xl font-black text-gray-900">₹{Math.round(parseFloat(formData.monthlyIncome) * config.maxEmiRatio).toLocaleString()}</p>
                      </div>
                      <div className="p-6 bg-purple-50 rounded-[2rem] border border-purple-100">
                        <p className="text-xs text-purple-600 uppercase font-black tracking-widest mb-1">Interest Rate</p>
                        <p className="text-2xl font-black text-gray-900">12% p.a</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <button onClick={() => onApply({
                        type: formData.loanType,
                        amount: Math.round(result.amount).toString(),
                        tenure: '60',
                        purpose: 'Personal Use'
                      })} className="btn-primary py-4">Apply Now</button>
                      <button onClick={() => setStep(1)} className="btn-secondary py-4">Recalculate</button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-20 h-20 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <AlertCircle className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">We're Sorry</h2>
                    <p className="text-gray-500 mb-8">Based on the details provided, your current eligibility is low.</p>
                    <div className="bg-orange-50 p-6 rounded-2xl text-left mb-8">
                      <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5" /> Tips to improve eligibility:
                      </h4>
                      <ul className="text-sm text-orange-700 space-y-2 list-disc pl-5">
                        <li>Reduce your existing monthly obligations</li>
                        <li>Consider a longer tenure for lower EMIs</li>
                        <li>Add a co-applicant with a steady income</li>
                      </ul>
                    </div>
                    <button onClick={() => setStep(1)} className="btn-secondary w-full py-4">Try with different details</button>
                  </>
                )}
              </div>
            )}
          </div>
          <div className="bg-blue-50 p-6 flex items-center justify-center gap-3">
            <ShieldCheck className="w-5 h-5 text-infincred-blue" />
            <p className="text-sm text-gray-600 font-medium">This is an indicative estimate and not a final offer.</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
