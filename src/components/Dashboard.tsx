import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LOAN_TYPES, LOAN_TENURES } from '../constants';
import { LoanEligibility } from './LoanEligibility';
import { applyForLoan, getUserLoans } from '../services/firestoreService';
import { 
  LayoutDashboard, 
  FileText, 
  History, 
  Settings, 
  LogOut, 
  Bell, 
  Search,
  Plus,
  TrendingUp,
  Clock,
  CheckCircle2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calculator,
  CreditCard,
  IndianRupee,
  Percent,
  Calendar,
  ArrowRight,
  Upload,
  FileCheck,
  Info,
  ShieldCheck
} from 'lucide-react';

interface DashboardProps {
  user: any;
  onLogout: () => void;
  processingFee: number;
  initialTab?: string;
  eligibilityConfig: {
    minIncome: number;
    maxEmiRatio: number;
  };
}

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: any) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold group ${
      active 
        ? 'bg-infincred-dark text-white shadow-xl shadow-black/10 scale-[1.02]' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-infincred-dark'
    }`}
  >
    <Icon className={`w-5 h-5 transition-transform duration-300 ${active ? 'scale-110' : 'group-hover:scale-110'}`} />
    <span className="text-sm">{label}</span>
  </button>
);

const LoanApplicationForm = ({ 
  onCancel, 
  onSuccess,
  initialData,
  user
}: { 
  onCancel: () => void, 
  onSuccess: () => void,
  initialData?: any,
  user: any
}) => {
  const [step, setStep] = useState(1);
  const [uploadedDocs, setUploadedDocs] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    type: initialData?.type || 'Personal Loan',
    amount: initialData?.amount || '',
    tenure: initialData?.tenure || '24',
    purpose: initialData?.purpose || '',
  });

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (step === 1) {
      if (!formData.amount || isNaN(Number(formData.amount)) || Number(formData.amount) <= 0) {
        setError('Please enter a valid loan amount.');
        return;
      }
      if (!formData.purpose.trim()) {
        setError('Please specify the purpose of the loan.');
        return;
      }
      setStep(2);
    } else {
      setSubmitting(true);
      try {
        await applyForLoan(user.uid, {
          ...formData,
          userName: user.name,
          userEmail: user.email
        });
        onSuccess();
      } catch (err: any) {
        setError(err.message || 'Failed to submit application');
      } finally {
        setSubmitting(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden max-w-3xl mx-auto">
      <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
        <div>
          <h3 className="text-xl font-bold text-gray-900">New Loan Application</h3>
          <p className="text-gray-500 text-sm">Complete the steps below to apply for your loan.</p>
        </div>
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 1 ? 'bg-infincred-blue text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
          <div className="w-8 h-0.5 bg-gray-200"></div>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${step >= 2 ? 'bg-infincred-blue text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        {step === 1 ? (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Loan Type</label>
                <select 
                  value={formData.type}
                  onChange={(e) => setFormData({...formData, type: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20"
                >
                  {LOAN_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Loan Amount (₹)</label>
                <input 
                  type="number" 
                  required
                  placeholder="e.g. 500000"
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  className={`w-full px-4 py-3 bg-gray-50 border ${error === 'Please enter a valid loan amount.' ? 'border-red-500' : 'border-gray-200'} rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20`}
                />
                {error === 'Please enter a valid loan amount.' && <p className="text-red-500 text-xs mt-1 font-semibold">{error}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Tenure (Months)</label>
                <select 
                  value={formData.tenure}
                  onChange={(e) => setFormData({...formData, tenure: e.target.value})}
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20"
                >
                  {LOAN_TENURES.map(tenure => (
                    <option key={tenure.value} value={tenure.value}>{tenure.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Purpose of Loan</label>
                <input 
                  type="text" 
                  required
                  placeholder="e.g. Home Renovation"
                  value={formData.purpose}
                  onChange={(e) => setFormData({...formData, purpose: e.target.value})}
                  className={`w-full px-4 py-3 bg-gray-50 border ${error === 'Please specify the purpose of the loan.' ? 'border-red-500' : 'border-gray-200'} rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20`}
                />
                {error === 'Please specify the purpose of the loan.' && <p className="text-red-500 text-xs mt-1 font-semibold">{error}</p>}
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-xl flex gap-3">
              <Info className="w-5 h-5 text-infincred-blue shrink-0" />
              <p className="text-xs text-blue-800 leading-relaxed">
                Based on your selected amount and tenure, your estimated EMI will be calculated in the next step. Please ensure all details are accurate.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FileCheck className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-bold">Upload Required Documents</h4>
              <p className="text-gray-500 text-sm">Please provide the following documents to process your application.</p>
            </div>

            <div className="space-y-4">
                { [
                  { name: 'Identity Proof', desc: 'Aadhar Card, PAN Card, or Passport' },
                  { name: 'Address Proof', desc: 'Utility Bill or Rental Agreement' },
                  { name: 'Income Proof', desc: 'Last 3 months salary slips or ITR' }
                ].map((doc, i) => (
                  <div key={i} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div>
                      <p className="font-bold text-gray-900">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.desc}</p>
                    </div>
                    <button 
                      type="button" 
                      onClick={() => {
                        if (!uploadedDocs.includes(doc.name)) {
                          setUploadedDocs([...uploadedDocs, doc.name]);
                          alert(`${doc.name} uploaded successfully!`);
                        } else {
                          alert(`${doc.name} is already uploaded.`);
                        }
                      }}
                      className={`flex items-center gap-2 font-bold text-sm hover:underline ${uploadedDocs.includes(doc.name) ? 'text-green-600' : 'text-infincred-blue'}`}
                    >
                      {uploadedDocs.includes(doc.name) ? <CheckCircle2 className="w-4 h-4" /> : <Upload className="w-4 h-4" />}
                      {uploadedDocs.includes(doc.name) ? 'Uploaded' : 'Upload'}
                    </button>
                  </div>
                ))}
            </div>

            <div className="flex items-center gap-3 p-4 bg-yellow-50 rounded-xl border border-yellow-100">
              <ShieldCheck className="w-5 h-5 text-yellow-600" />
              <p className="text-xs text-yellow-800">
                By clicking submit, you agree to our terms and conditions for credit assessment.
              </p>
            </div>
          </div>
        )}

        <div className="mt-10 flex gap-4">
          <button 
            type="button"
            onClick={step === 1 ? onCancel : () => setStep(1)}
            className="flex-1 px-6 py-4 border-2 border-gray-200 text-gray-600 rounded-xl font-bold hover:bg-gray-50 transition-all"
          >
            {step === 1 ? 'Cancel' : 'Back'}
          </button>
          <button 
            type="submit"
            disabled={submitting}
            className="flex-2 px-6 py-4 bg-infincred-blue text-white rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : step === 1 ? 'Next Step' : 'Submit Application'} <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
};

const LoanCalculator = ({ onApply }: { onApply: (data?: any) => void }) => {
  const [amount, setAmount] = useState(500000);
  const [interest, setInterest] = useState(10.5);
  const [tenure, setTenure] = useState(24);

  const emi = useMemo(() => {
    const r = interest / 12 / 100;
    const n = tenure;
    const p = amount;
    const emiValue = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return isNaN(emiValue) ? 0 : Math.round(emiValue);
  }, [amount, interest, tenure]);

  const totalPayment = emi * tenure;
  const totalInterest = totalPayment - amount;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold text-gray-900">Loan EMI Calculator</h3>
        <p className="text-gray-500 text-sm">Estimate your monthly payments and total interest.</p>
      </div>
      <div className="p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <IndianRupee className="w-4 h-4 text-infincred-blue" /> Loan Amount
              </label>
              <span className="text-lg font-bold text-infincred-blue">₹{amount.toLocaleString()}</span>
            </div>
            <input 
              type="range" 
              min="10000" 
              max="10000000" 
              step="10000"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-infincred-blue"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>₹10K</span>
              <span>₹1Cr</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Percent className="w-4 h-4 text-infincred-blue" /> Interest Rate (p.a)
              </label>
              <span className="text-lg font-bold text-infincred-blue">{interest}%</span>
            </div>
            <input 
              type="range" 
              min="5" 
              max="30" 
              step="0.1"
              value={interest}
              onChange={(e) => setInterest(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-infincred-blue"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>5%</span>
              <span>30%</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between items-center mb-4">
              <label className="text-sm font-bold text-gray-700 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-infincred-blue" /> Tenure (Months)
              </label>
              <span className="text-lg font-bold text-infincred-blue">{tenure} Months</span>
            </div>
            <input 
              type="range" 
              min="6" 
              max="120" 
              step="6"
              value={tenure}
              onChange={(e) => setTenure(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-infincred-blue"
            />
            <div className="flex justify-between text-xs text-gray-400 mt-2">
              <span>6m</span>
              <span>120m</span>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 rounded-2xl p-8 flex flex-col justify-center items-center text-center">
          <p className="text-gray-600 font-medium mb-2">Your Monthly EMI</p>
          <p className="text-5xl font-bold text-infincred-blue mb-8">₹{emi.toLocaleString()}</p>
          
          <div className="w-full grid grid-cols-2 gap-4 pt-8 border-t border-blue-100">
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Total Interest</p>
              <p className="text-lg font-bold text-gray-900">₹{Math.max(0, Math.round(totalInterest)).toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Total Payable</p>
              <p className="text-lg font-bold text-gray-900">₹{Math.max(0, Math.round(totalPayment)).toLocaleString()}</p>
            </div>
          </div>

          <button 
            onClick={() => onApply({
              type: 'Personal Loan',
              amount: amount.toString(),
              tenure: tenure.toString(),
              purpose: 'General Purpose'
            })}
            className="btn-primary w-full mt-10 py-4 shadow-lg shadow-blue-200"
          >
            Apply for this Loan
          </button>
        </div>
      </div>
    </div>
  );
};

const LoanDetailCard = ({ loan }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);
  
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-5 flex justify-between items-center">
        <div>
          <p className="text-[10px] font-bold text-infincred-blue uppercase tracking-wider mb-0.5">{loan.id}</p>
          <h4 className="font-bold text-gray-900 text-sm">{loan.type}</h4>
        </div>
        <div className="text-right">
          <p className="font-bold text-gray-900 text-sm">{loan.amount}</p>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${loan.status === 'Approved' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}`}>
            {loan.status}
          </span>
        </div>
      </div>
      
      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-5 pb-5 border-t border-gray-50 pt-4"
          >
            <div className="grid grid-cols-2 gap-y-4 gap-x-2 text-xs">
              <div>
                <p className="text-gray-500 mb-0.5">Disbursal Date</p>
                <p className="font-semibold text-gray-900">{loan.disbursalDate}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-0.5">Interest Rate</p>
                <p className="font-semibold text-gray-900">{loan.interestRate}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-0.5">Next EMI Date</p>
                <p className="font-semibold text-gray-900">{loan.nextEmiDate}</p>
              </div>
              <div>
                <p className="text-gray-500 mb-0.5">Application Date</p>
                <p className="font-semibold text-gray-900">{loan.date}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <button 
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full py-2.5 bg-gray-50 text-gray-600 text-[11px] font-bold hover:bg-gray-100 transition-colors flex items-center justify-center gap-1.5 border-t border-gray-100"
      >
        {isExpanded ? 'Hide Details' : 'View Details'}
      </button>
    </div>
  );
};

const StatusBadge = ({ status }: { status: string }) => {
  const config: Record<string, { icon: any, color: string, bg: string }> = {
    'Approved': { icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    'Pending': { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
    'Rejected': { icon: XCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    'Completed': { icon: CheckCircle2, color: 'text-blue-600', bg: 'bg-blue-50' },
  };

  const { icon: Icon, color, bg } = config[status] || { icon: Info, color: 'text-gray-600', bg: 'bg-gray-50' };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${bg} ${color} border border-current/10`}>
      <Icon className="w-3.5 h-3.5" />
      {status}
    </span>
  );
};

const ApplicationStatusCard: React.FC<{ loan: any }> = ({ loan }) => {
  const steps = ['Applied', 'Verified', 'Approved', 'Disbursed'];
  const currentStep = loan.status === 'Approved' ? 2 : loan.status === 'Pending' ? 1 : 0;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-6">
        <div>
          <p className="text-[10px] font-bold text-infincred-blue uppercase tracking-wider mb-1">{loan.id}</p>
          <h4 className="font-bold text-gray-900 text-sm mb-2">{loan.type}</h4>
          <StatusBadge status={loan.status} />
        </div>
        <div className="text-right">
          <p className="font-bold text-gray-900 text-sm">{loan.amount}</p>
          <p className="text-[10px] text-gray-500 mt-1">{loan.date}</p>
        </div>
      </div>
      
      <div className="relative px-2 pt-4">
        <div className="absolute top-[5px] left-0 w-full h-0.5 bg-gray-100"></div>
        <div 
          className="absolute top-[5px] left-0 h-0.5 bg-infincred-blue transition-all duration-500" 
          style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
        ></div>
        <div className="relative flex justify-between">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-col items-center">
              <div className={`w-2.5 h-2.5 rounded-full border-2 ${i <= currentStep ? 'bg-infincred-blue border-infincred-blue' : 'bg-white border-gray-200'} z-10`}></div>
              <span className={`text-[9px] mt-2 font-bold uppercase tracking-tighter ${i <= currentStep ? 'text-infincred-blue' : 'text-gray-400'}`}>{step}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const LoanApplicationsStatus = ({ loans }: { loans: any[] }) => (
  <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden">
    <div className="p-8 border-b border-gray-100 bg-gray-50/50">
      <h3 className="text-2xl font-black text-gray-900 tracking-tight">Application Status</h3>
      <p className="text-gray-500 font-medium">Track the progress of your loan applications.</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
            <th className="px-8 py-5">Application ID</th>
            <th className="px-8 py-5">Loan Type</th>
            <th className="px-8 py-5">Amount</th>
            <th className="px-8 py-5">Status</th>
            <th className="px-8 py-5 text-right">Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {loans.map((loan) => (
            <tr key={loan.id} className="hover:bg-blue-50/30 transition-colors group">
              <td className="px-8 py-6 font-black text-gray-900">{loan.id}</td>
              <td className="px-8 py-6 text-gray-600 font-medium">{loan.type}</td>
              <td className="px-8 py-6 font-black text-infincred-blue">{loan.amount}</td>
              <td className="px-8 py-6">
                <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                  loan.status === 'Approved' ? 'bg-green-100 text-green-700' : 
                  loan.status === 'Pending' ? 'bg-orange-100 text-orange-700' : 
                  'bg-gray-100 text-gray-700'
                }`}>
                  {loan.status}
                </span>
              </td>
              <td className="px-8 py-6 text-gray-400 text-sm font-bold text-right">{loan.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const LoanHistory = ({ loans }: { loans: any[] }) => (
  <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-white shadow-2xl overflow-hidden">
    <div className="p-8 border-b border-gray-100 bg-gray-50/50">
      <h3 className="text-2xl font-black text-gray-900 tracking-tight">Application History</h3>
      <p className="text-gray-500 font-medium">View your completed and past loan applications.</p>
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead>
          <tr className="bg-gray-50/50 text-gray-400 text-[10px] uppercase tracking-[0.2em] font-black">
            <th className="px-8 py-5">Application ID</th>
            <th className="px-8 py-5">Loan Type</th>
            <th className="px-8 py-5">Amount</th>
            <th className="px-8 py-5">Status</th>
            <th className="px-8 py-5 text-right">Completion Date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {loans.map((loan) => (
            <tr key={loan.id} className="hover:bg-blue-50/30 transition-colors group">
              <td className="px-8 py-6 font-black text-gray-900">{loan.id}</td>
              <td className="px-8 py-6 text-gray-600 font-medium">{loan.type}</td>
              <td className="px-8 py-6 font-black text-infincred-blue">{loan.amount}</td>
              <td className="px-8 py-6">
                <StatusBadge status={loan.status} />
              </td>
              <td className="px-8 py-6 text-gray-400 text-sm font-bold text-right">{loan.completionDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

const SuccessView = ({ onDone, processingFee }: { onDone: () => void, processingFee: number }) => (
  <div className="max-w-2xl mx-auto text-center py-12 px-4">
    <motion.div 
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6"
    >
      <CheckCircle2 className="w-10 h-10" />
    </motion.div>
    <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Successful!</h2>
    <p className="text-gray-600 mb-8 text-lg">
      Your loan application has been submitted and is currently under review. 
      To expedite the process, please pay the mandatory processing fee.
    </p>
    
    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl mb-10">
      <div className="flex justify-between items-center mb-6 pb-6 border-b border-gray-100">
        <span className="text-gray-500 font-medium">Loan Processing Fee</span>
        <span className="text-2xl font-bold text-gray-900">₹{processingFee.toLocaleString()}</span>
      </div>
      <button 
        onClick={() => alert(`Redirecting to payment gateway for ₹${processingFee}...`)}
        className="w-full btn-primary py-4 text-lg flex items-center justify-center gap-2 shadow-lg shadow-blue-200"
      >
        <CreditCard className="w-5 h-5" /> Pay Processing Fee
      </button>
      <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-2">
        <ShieldCheck className="w-4 h-4" /> Secure 256-bit SSL encrypted payment
      </p>
    </div>
    
    <button 
      onClick={onDone}
      className="text-gray-500 font-bold hover:text-infincred-blue transition-colors"
    >
      Go back to Dashboard
    </button>
  </div>
);

const SettingsView = ({ user }: { user: any }) => (
  <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden max-w-2xl">
    <div className="p-6 border-b border-gray-100">
      <h3 className="text-xl font-bold text-gray-900">Account Settings</h3>
      <p className="text-gray-500 text-sm">Manage your personal information and preferences.</p>
    </div>
    <div className="p-8 space-y-8">
      <div className="flex items-center gap-6">
        <div className="w-20 h-20 bg-infincred-blue rounded-full flex items-center justify-center text-white text-3xl font-bold">
          {user.name[0]}
        </div>
        <div>
          <h4 className="text-lg font-bold text-gray-900">{user.name}</h4>
          <p className="text-gray-500">{user.email}</p>
          <button 
            onClick={() => alert('Profile photo update coming soon!')}
            className="text-infincred-blue text-sm font-bold mt-2 hover:underline"
          >
            Change Photo
          </button>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
          <input type="text" defaultValue={user.name} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
          <input type="email" defaultValue={user.email} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-infincred-blue/20" />
        </div>
      </div>

      <div className="pt-6 border-t border-gray-100">
        <h4 className="font-bold text-gray-900 mb-4">Security</h4>
        <button className="btn-secondary py-3 px-6 text-sm">Change Password</button>
      </div>
      
      <div className="pt-6 border-t border-gray-100 flex justify-end gap-4">
        <button className="px-6 py-3 text-gray-500 font-bold hover:bg-gray-50 rounded-xl transition-all">Cancel</button>
        <button 
          onClick={() => alert('Settings saved successfully!')}
          className="btn-primary py-3 px-8"
        >
          Save Changes
        </button>
      </div>
    </div>
  </div>
);

const StatCard = ({ label, value, trend, icon: Icon, color, gradient }: any) => (
  <div className={`p-6 rounded-3xl border border-white shadow-xl shadow-gray-200/50 relative overflow-hidden group hover:-translate-y-1 transition-all bg-white`}>
    <div className={`absolute top-0 right-0 w-32 h-32 ${gradient} opacity-10 rounded-full -mr-10 -mt-10 transition-all group-hover:scale-110`}></div>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <div className={`p-4 rounded-2xl ${color} shadow-sm`}>
        <Icon className="w-6 h-6" />
      </div>
      {trend && (
        <span className={`text-xs font-black px-3 py-1 rounded-full ${trend.includes('+') || trend === 'Excellent' ? 'text-green-600 bg-green-50' : 'text-blue-600 bg-blue-50'}`}>
          {trend}
        </span>
      )}
    </div>
    <p className="text-gray-500 text-sm font-bold mb-1 relative z-10">{label}</p>
    <p className="text-3xl font-black text-gray-900 relative z-10">{value}</p>
  </div>
);

export const Dashboard: React.FC<DashboardProps> = ({ 
  user, 
  onLogout, 
  processingFee, 
  initialTab = 'overview',
  eligibilityConfig
}) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [applicationInitialData, setApplicationInitialData] = useState<any>(null);
  const [activeLoans, setActiveLoans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user.uid) return;
    const unsubscribe = getUserLoans(user.uid, (loans) => {
      setActiveLoans(loans);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [user.uid]);

  const handleApplyNewLoan = (defaults?: any) => {
    setApplicationInitialData(defaults || {
      type: 'Personal Loan',
      amount: '100000',
      tenure: '12',
      purpose: 'Home Improvement'
    });
    setActiveTab('apply');
  };

  const pastLoans = activeLoans.filter(l => l.status === 'Completed' || l.status === 'Rejected');
  const currentLoans = activeLoans.filter(l => l.status !== 'Completed' && l.status !== 'Rejected');

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] font-sans">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-100 hidden lg:flex flex-col sticky top-0 h-screen p-8">
        <div className="flex items-center gap-3 group cursor-pointer mb-12">
          <div className="w-10 h-10 bg-infincred-dark rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
            <span className="text-white font-black text-xl">If</span>
          </div>
          <span className="text-2xl font-black text-infincred-dark tracking-tighter">InfinCred</span>
        </div>
        
        <nav className="flex-grow space-y-2">
          <SidebarItem 
            icon={LayoutDashboard} 
            label="Overview" 
            active={activeTab === 'overview'} 
            onClick={() => setActiveTab('overview')}
          />
          <SidebarItem 
            icon={Plus} 
            label="Apply Now" 
            active={activeTab === 'apply'} 
            onClick={() => {
              setApplicationInitialData(null);
              setActiveTab('apply');
            }}
          />
          <SidebarItem 
            icon={Calculator} 
            label="Check Eligibility" 
            active={activeTab === 'eligibility'} 
            onClick={() => setActiveTab('eligibility')}
          />
          <SidebarItem 
            icon={Calculator} 
            label="Loan Calculator" 
            active={activeTab === 'calculator'} 
            onClick={() => setActiveTab('calculator')}
          />
          <SidebarItem 
            icon={FileText} 
            label="My Applications" 
            active={activeTab === 'applications'} 
            onClick={() => setActiveTab('applications')}
          />
          <SidebarItem 
            icon={History} 
            label="Application History" 
            active={activeTab === 'history'} 
            onClick={() => setActiveTab('history')}
          />
          <SidebarItem 
            icon={Settings} 
            label="Settings" 
            active={activeTab === 'settings'} 
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div className="mt-auto pt-6 border-t border-gray-100">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all font-bold group"
          >
            <LogOut className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 lg:p-10 max-w-7xl mx-auto w-full overflow-y-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h1 className="text-4xl font-black text-infincred-dark tracking-tight mb-2">
              Welcome back, <span className="vibrant-text italic">{user.name.split(' ')[0]}!</span>
            </h1>
            <p className="text-gray-500 font-medium">Here's what's happening with your finances today.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center bg-white border border-gray-200 rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-infincred-blue/20 transition-all">
              <Search className="w-5 h-5 text-gray-400 mr-2" />
              <input 
                type="text" 
                placeholder="Search transactions..." 
                className="bg-transparent border-none focus:outline-none text-sm font-medium w-48"
              />
            </div>
            <button 
              onClick={() => alert('No new notifications')}
              className="p-3 bg-white border border-gray-200 rounded-2xl text-gray-500 hover:text-infincred-dark relative transition-all hover:shadow-md"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-3 right-3 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="w-12 h-12 bg-infincred-dark rounded-2xl flex items-center justify-center text-white font-black shadow-lg shadow-black/10">
              {user.name[0]}
            </div>
          </div>
        </header>

        {/* Stats Grid */}
        {activeTab === 'overview' ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              <StatCard 
                label="Total Loan Amount" 
                value="₹17,00,000" 
                trend="+12%" 
                icon={TrendingUp} 
                color="bg-blue-50 text-blue-600" 
                gradient="bg-blue-600"
              />
              <StatCard 
                label="Active Applications" 
                value="2" 
                icon={FileText} 
                color="bg-purple-50 text-purple-600" 
                gradient="bg-purple-600"
              />
              <StatCard 
                label="Next EMI Date" 
                value="05 Mar 2024" 
                icon={Clock} 
                color="bg-orange-50 text-orange-600" 
                gradient="bg-orange-600"
              />
              <StatCard 
                label="Credit Score" 
                value="785" 
                trend="Excellent" 
                icon={CheckCircle2} 
                color="bg-emerald-50 text-emerald-600" 
                gradient="bg-emerald-600"
              />
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Application Status Section */}
              <div className="lg:col-span-2 space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold text-gray-900">Application Status</h3>
                  <button 
                    onClick={() => setActiveTab('applications')}
                    className="text-infincred-blue text-sm font-bold hover:underline"
                  >
                    View All Applications
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {currentLoans.length > 0 ? (
                    currentLoans.map((loan) => (
                      <ApplicationStatusCard key={loan.id} loan={loan} />
                    ))
                  ) : (
                    <div className="md:col-span-2 bg-white p-10 rounded-2xl border border-dashed border-gray-200 text-center">
                      <p className="text-gray-400 font-medium">No active applications found.</p>
                    </div>
                  )}
                </div>

                {/* Active Loans Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                    <h3 className="font-bold text-gray-900">Recent Activity</h3>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-gray-50 text-gray-500 text-xs uppercase tracking-wider">
                          <th className="px-6 py-4 font-bold">Application ID</th>
                          <th className="px-6 py-4 font-bold">Loan Type</th>
                          <th className="px-6 py-4 font-bold">Amount</th>
                          <th className="px-6 py-4 font-bold">Status</th>
                          <th className="px-6 py-4 font-bold">Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {activeLoans.length > 0 ? (
                          activeLoans.map((loan) => (
                            <tr key={loan.id} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 font-semibold text-gray-900">{loan.id.slice(-6)}</td>
                              <td className="px-6 py-4 text-gray-600">{loan.type}</td>
                              <td className="px-6 py-4 font-bold text-gray-900">₹{parseInt(loan.amount).toLocaleString()}</td>
                              <td className="px-6 py-4">
                                <StatusBadge status={loan.status} />
                              </td>
                              <td className="px-6 py-4 text-gray-500 text-sm">{loan.date}</td>
                            </tr>
                          ))
                        ) : (
                          <tr>
                            <td colSpan={5} className="px-6 py-10 text-center text-gray-400">No activity yet.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="space-y-6">
                <div className="vibrant-gradient p-8 rounded-[2rem] text-white relative overflow-hidden shadow-2xl shadow-blue-900/20">
                  <div className="relative z-10">
                    <h3 className="text-2xl font-black mb-3">Need more funds?</h3>
                    <p className="text-blue-100 text-sm mb-8 font-medium">Apply for a new loan in just 5 minutes with our instant approval process.</p>
                    <button 
                      onClick={() => handleApplyNewLoan()}
                      className="w-full bg-white text-infincred-blue py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-blue-50 transition-all hover:scale-105 shadow-xl"
                    >
                      <Plus className="w-6 h-6" /> Apply New Loan
                    </button>
                  </div>
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
                  <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/5 rounded-full blur-xl"></div>
                </div>

                {/* Detailed Loan Info Section */}
                <div className="pt-2">
                  <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-infincred-blue" />
                    Loan Details
                  </h3>
                  <div className="space-y-4">
                    {activeLoans.map((loan) => (
                      <LoanDetailCard key={loan.id} loan={loan} />
                    ))}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                  <h3 className="font-bold text-gray-900 mb-4">Support</h3>
                  <div className="space-y-4">
                    <button 
                      onClick={() => alert('Help Center is coming soon!')}
                      className="w-full flex items-center justify-between p-3 rounded-xl border border-gray-100 hover:bg-gray-50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-infincred-blue">
                          <AlertCircle className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                          <p className="text-sm font-bold text-gray-900">Help Center</p>
                          <p className="text-xs text-gray-500">FAQs and guides</p>
                        </div>
                      </div>
                      <Plus className="w-4 h-4 text-gray-400 group-hover:text-infincred-blue transition-colors" />
                    </button>
                  </div>
                </div>

                {/* Quick Calculator Shortcut */}
                <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mt-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-yellow-50 rounded-lg flex items-center justify-center text-yellow-600">
                      <Calculator className="w-5 h-5" />
                    </div>
                    <h3 className="font-bold text-gray-900">Quick Calculator</h3>
                  </div>
                  <p className="text-sm text-gray-500 mb-6">Plan your next big purchase with our easy EMI estimator.</p>
                  <button 
                    onClick={() => setActiveTab('calculator')}
                    className="w-full btn-secondary py-3 text-sm flex items-center justify-center gap-2"
                  >
                    Open Calculator <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </>
        ) : activeTab === 'calculator' ? (
          <LoanCalculator onApply={(data) => handleApplyNewLoan(data)} />
        ) : activeTab === 'applications' ? (
          <LoanApplicationsStatus loans={activeLoans} />
        ) : activeTab === 'history' ? (
          <LoanHistory loans={pastLoans} />
        ) : activeTab === 'settings' ? (
          <SettingsView user={user} />
        ) : activeTab === 'eligibility' ? (
          <LoanEligibility 
            onBack={() => setActiveTab('overview')} 
            onApply={(data) => handleApplyNewLoan(data)} 
            config={eligibilityConfig}
          />
        ) : activeTab === 'success' ? (
          <SuccessView onDone={() => setActiveTab('overview')} processingFee={processingFee} />
        ) : (
          <LoanApplicationForm 
            onCancel={() => setActiveTab('overview')} 
            onSuccess={() => setActiveTab('success')}
            initialData={applicationInitialData}
            user={user}
          />
        )}
      </main>
    </div>
  );
};
