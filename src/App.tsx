/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, 
  Menu, 
  X, 
  ArrowRight, 
  User, 
  CreditCard, 
  GraduationCap, 
  Briefcase, 
  Home, 
  Building2, 
  ShieldCheck, 
  Globe,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  Phone,
  Mail,
  MapPin,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Login } from './components/Login';
import { Dashboard } from './components/Dashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { LoanEligibility } from './components/LoanEligibility';
import { auth } from './lib/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { syncUser, getSettings, updateSettings, subscribeToSettings, getUser } from './services/firestoreService';

type ViewState = 'landing' | 'login' | 'dashboard' | 'admin' | 'eligibility';

const Navbar = ({ onLoginClick }: { onLoginClick: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-white/90 backdrop-blur-sm py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="w-10 h-10 bg-infincred-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">If</span>
              </div>
              <span className="text-2xl font-bold text-infincred-blue tracking-tight">InfinCred</span>
            </div>
            <div className="hidden md:ml-10 md:flex md:space-x-8">
              <a href="#" className="text-gray-700 hover:text-infincred-blue px-3 py-2 text-sm font-medium transition-colors">About Us</a>
              <div className="relative group">
                <button className="text-gray-700 group-hover:text-infincred-blue px-3 py-2 text-sm font-medium flex items-center gap-1 transition-colors">
                  Products <ChevronDown className="w-4 h-4" />
                </button>
                <div className="absolute left-0 mt-2 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                  <div className="py-1">
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Personal Loans</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Student Loans</a>
                    <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Business Loans</a>
                  </div>
                </div>
              </div>
              <a href="#" className="text-gray-700 hover:text-infincred-blue px-3 py-2 text-sm font-medium transition-colors">In The News</a>
              <a href="#" className="text-gray-700 hover:text-infincred-blue px-3 py-2 text-sm font-medium transition-colors">Contact Us</a>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <button className="text-infincred-blue font-semibold hover:text-blue-800 px-4 py-2 transition-colors">Pay EMI</button>
            <button onClick={onLoginClick} className="btn-primary">Login</button>
          </div>
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-infincred-blue focus:outline-none">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-infincred-blue hover:bg-gray-50">About Us</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-infincred-blue hover:bg-gray-50">Products</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-infincred-blue hover:bg-gray-50">In The News</a>
              <a href="#" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-infincred-blue hover:bg-gray-50">Contact Us</a>
              <div className="pt-4 pb-3 border-t border-gray-100 flex flex-col gap-2">
                <button className="w-full text-center text-infincred-blue font-semibold py-2">Pay EMI</button>
                <button onClick={onLoginClick} className="btn-primary w-full">Login</button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = ({ onApplyClick, onEligibilityClick }: { onApplyClick: () => void, onEligibilityClick: () => void }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-gradient-to-l from-blue-100/50 to-transparent rounded-l-[100px] hidden lg:block"></div>
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-vibrant-purple/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-vibrant-pink/10 rounded-full blur-3xl"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl lg:text-8xl font-black text-infincred-dark leading-tight mb-8">
              Borrow with <span className="vibrant-text">Confidence</span>
            </h1>
            <p className="text-xl text-gray-600 mb-12 max-w-lg leading-relaxed font-medium">
              Experience the future of finance. New-age tech and analytics-driven NBFC offering tailored loans for your dreams.
            </p>
            <div className="flex flex-wrap gap-4">
              <button 
                onClick={onApplyClick}
                className="btn-primary text-lg px-8 py-4 flex items-center gap-2"
              >
                Apply Now <ArrowRight className="w-5 h-5" />
              </button>
              <button 
                onClick={onEligibilityClick}
                className="btn-secondary text-lg px-8 py-4"
              >
                Check Eligibility
              </button>
            </div>
            <div className="mt-16 flex items-center gap-12">
              <div>
                <p className="text-4xl font-black text-infincred-blue">1M+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">Customers</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <p className="text-4xl font-black text-vibrant-purple">₹10K Cr+</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">Disbursed</p>
              </div>
              <div className="w-px h-12 bg-gray-200"></div>
              <div>
                <p className="text-4xl font-black text-vibrant-teal">4.5/5</p>
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mt-1">Rating</p>
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-12 lg:mt-0 relative"
          >
            <img 
              src="https://picsum.photos/seed/finance/800/600" 
              alt="Professional Finance" 
              className="rounded-3xl shadow-2xl relative z-10"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20 flex items-center gap-4 border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Secure & Fast</p>
                <p className="text-sm text-gray-500">100% Digital Process</p>
              </div>
            </div>
            <div className="absolute -top-6 -right-6 w-32 h-32 bg-infincred-yellow rounded-full -z-10 opacity-20 blur-2xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ icon: Icon, title, description, onApply, color }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white/80 backdrop-blur-sm p-8 rounded-[2.5rem] border border-white shadow-xl shadow-gray-200/50 group transition-all"
  >
    <div className={`w-16 h-16 ${color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform shadow-lg`}>
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="text-2xl font-black mb-4 text-gray-900 tracking-tight">{title}</h3>
    <p className="text-gray-500 mb-8 font-medium leading-relaxed line-clamp-3">{description}</p>
    <button 
      onClick={onApply}
      className="text-infincred-blue font-black flex items-center gap-2 group-hover:gap-4 transition-all"
    >
      Apply Now <ArrowRight className="w-5 h-5" />
    </button>
  </motion.div>
);

const ProductGrid = ({ onApply }: { onApply: () => void }) => {
  const products = [
    {
      icon: User,
      title: "Personal Loans",
      description: "Quick personal loans for all your needs with minimal documentation and fast approval.",
      color: "bg-gradient-to-br from-blue-500 to-blue-700"
    },
    {
      icon: GraduationCap,
      title: "Student Loans",
      description: "Comprehensive education loans for domestic and international studies to fuel your dreams.",
      color: "bg-gradient-to-br from-purple-500 to-purple-700"
    },
    {
      icon: Briefcase,
      title: "Business Loans",
      description: "Customized financing solutions for MSMEs and startups to scale their operations.",
      color: "bg-gradient-to-br from-orange-500 to-orange-700"
    },
    {
      icon: Home,
      title: "Loan Against Property",
      description: "Unlock the value of your property with our flexible secured loan options.",
      color: "bg-gradient-to-br from-emerald-500 to-emerald-700"
    },
    {
      icon: Building2,
      title: "School Financing",
      description: "Specialized infrastructure and working capital loans for educational institutions.",
      color: "bg-gradient-to-br from-pink-500 to-pink-700"
    },
    {
      icon: Globe,
      title: "Embedded Financing",
      description: "Seamlessly integrate credit into your platform with our advanced API solutions.",
      color: "bg-gradient-to-br from-cyan-500 to-cyan-700"
    }
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-6xl font-black mb-6 text-gray-900 tracking-tight">Our Loan Products</h2>
          <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium">
            Tailored financial solutions designed to help you achieve your personal and professional goals.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {products.map((product, index) => (
            <ProductCard 
              key={index} 
              icon={product.icon} 
              title={product.title} 
              description={product.description} 
              onApply={onApply} 
              color={product.color}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const NewsSection = () => {
  const news = [
    {
      title: "InfinCred Finance appoints Gaurav Maheshwari as CFO",
      source: "Entrackr",
      date: "Feb 15, 2024",
      link: "#"
    },
    {
      title: "Former Standard Chartered CFO joins InfinCred Finance",
      source: "Economic Times",
      date: "Feb 12, 2024",
      link: "#"
    },
    {
      title: "How InfinCred views the issue of peer recognition",
      source: "BW People",
      date: "Feb 10, 2024",
      link: "#"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div>
            <h2 className="text-5xl lg:text-6xl font-black mb-6 text-gray-900 tracking-tight">In The News</h2>
            <p className="text-xl text-gray-500 font-medium">Stay updated with the latest happenings at InfinCred.</p>
          </div>
          <button className="flex items-center gap-3 text-infincred-blue font-black text-lg hover:gap-5 transition-all">
            View All News <ArrowRight className="w-6 h-6" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {news.map((item, index) => (
            <motion.a 
              key={index}
              href={item.link}
              whileHover={{ y: -10 }}
              className="group p-10 rounded-[2.5rem] bg-slate-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 transition-all"
            >
              <p className="text-xs font-black text-infincred-blue uppercase tracking-[0.2em] mb-4">{item.source}</p>
              <h3 className="text-2xl font-black mb-6 text-gray-900 leading-tight group-hover:text-infincred-blue transition-colors">{item.title}</h3>
              <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200">
                <span className="text-sm text-gray-400 font-bold">{item.date}</span>
                <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-infincred-blue transition-colors" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-infincred-dark text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <span className="text-infincred-blue font-bold text-xl">If</span>
              </div>
              <span className="text-2xl font-bold tracking-tight">InfinCred</span>
            </div>
            <p className="text-gray-400 mb-8 leading-relaxed">
              InfinCred Finance is a new-age tech and analytics-driven NBFC. We offer Personal, Education, and Business loans.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-infincred-blue transition-colors"><Facebook className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-infincred-blue transition-colors"><Twitter className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-infincred-blue transition-colors"><Linkedin className="w-5 h-5" /></a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-infincred-blue transition-colors"><Instagram className="w-5 h-5" /></a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Our Team</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">CSR</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8">Products</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Personal Loans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Student Loans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Business Loans</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Loan Against Property</a></li>
              <li><a href="#" className="hover:text-white transition-colors">School Financing</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8">Contact Us</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-infincred-blue shrink-0" />
                <span>Unit No. 1203, 12th Floor, B Wing, The Capital, BKC, Mumbai - 400051</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-infincred-blue shrink-0" />
                <span>1800-102-2192</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-infincred-blue shrink-0" />
                <span>care@infincred.in</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© 2024 InfinCred Financial Services Limited. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
            <a href="#" className="hover:text-white transition-colors">Fair Practice Code</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [user, setUser] = useState<any>(null);
  const userRef = React.useRef<any>(null);
  const [loading, setLoading] = useState(true);
  const [processingFee, setProcessingFee] = useState(2500);
  const [pendingTab, setPendingTab] = useState<string | null>(null);
  const [platformConfig, setPlatformConfig] = useState({
    allowEmailLogin: true,
    allowPhoneLogin: true,
    minMonthlyIncome: 25000,
    maxEmiRatio: 0.5,
  });

  useEffect(() => {
    const unsubscribe = subscribeToSettings((settings) => {
      if (settings) {
        if (settings.processingFee) setProcessingFee(settings.processingFee);
        if (settings.platformConfig) setPlatformConfig(settings.platformConfig);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setLoading(true);
      if (firebaseUser) {
        // Fetch user data from Firestore to get the correct role
        const firestoreUser = await getUser(firebaseUser.uid);
        const isAdmin = firebaseUser.email === 'admin@infincred.in' || firestoreUser?.role === 'admin';
        
        const userData = {
          name: firestoreUser?.name || firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
          email: firebaseUser.email,
          role: isAdmin ? 'admin' : 'user',
          uid: firebaseUser.uid
        };
        setUser(userData);
        userRef.current = userData;
        await syncUser(userData);

        setView(prev => {
          if (prev === 'login' || prev === 'landing' || (prev === 'dashboard' && isAdmin)) {
            return isAdmin ? 'admin' : 'dashboard';
          }
          return prev;
        });
      } else {
        // Only clear if not a demo user
        if (!userRef.current?.isDemo) {
          setUser(null);
          userRef.current = null;
          setView(prev => {
            if (prev !== 'eligibility' && prev !== 'login') {
              return 'landing';
            }
            return prev;
          });
        }
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateProcessingFee = async (fee: number) => {
    setProcessingFee(fee);
    await updateSettings({ processingFee: fee });
  };

  const handleUpdatePlatformConfig = async (config: any) => {
    setPlatformConfig(config);
    await updateSettings({ platformConfig: config });
  };

  const handleLogin = (userData: any) => {
    setUser(userData);
    userRef.current = userData;
    if (userData.role === 'admin') {
      setView('admin');
    } else {
      setView('dashboard');
    }
    window.scrollTo(0, 0);
  };

  const handleLogout = async () => {
    try {
      if (auth) {
        await signOut(auth);
      }
      setUser(null);
      userRef.current = null;
      setView('landing');
      window.scrollTo(0, 0);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-infincred-blue border-t-transparent rounded-full animate-spin"></div>
          <p className="text-infincred-blue font-black tracking-widest uppercase text-xs">Loading InfinCred...</p>
        </div>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <Login 
        onLogin={handleLogin} 
        onBack={() => setView('landing')} 
        config={platformConfig}
      />
    );
  }

  if (view === 'dashboard' && user) {
    return (
      <Dashboard 
        user={user} 
        onLogout={handleLogout} 
        processingFee={processingFee} 
        initialTab={pendingTab || 'overview'}
        eligibilityConfig={{
          minIncome: platformConfig.minMonthlyIncome,
          maxEmiRatio: platformConfig.maxEmiRatio
        }}
      />
    );
  }

  if (view === 'admin' && user?.role === 'admin') {
    return (
      <AdminDashboard 
        user={user} 
        onLogout={handleLogout} 
        processingFee={processingFee} 
        setProcessingFee={handleUpdateProcessingFee}
        platformConfig={platformConfig}
        setPlatformConfig={handleUpdatePlatformConfig}
      />
    );
  }

  if (view === 'eligibility') {
    return (
      <LoanEligibility 
        onBack={() => setView('landing')} 
        onApply={() => setView('login')} 
        config={{
          minIncome: platformConfig.minMonthlyIncome,
          maxEmiRatio: platformConfig.maxEmiRatio
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onLoginClick={() => setView('login')} />
      <main className="flex-grow">
        <Hero 
          onApplyClick={() => {
            setPendingTab('apply');
            setView('login');
          }} 
          onEligibilityClick={() => setView('eligibility')} 
        />
        <ProductGrid onApply={() => {
          setPendingTab('apply');
          setView('login');
        }} />
        <NewsSection />
        
        {/* CTA Section */}
        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 vibrant-gradient"></div>
          <div className="absolute top-0 left-0 w-full h-full opacity-20">
            <div className="absolute top-20 left-10 w-96 h-96 border-[40px] border-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-20 right-10 w-[500px] h-[500px] border-[60px] border-white/10 rounded-full blur-3xl"></div>
          </div>
          <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
            >
              <h2 className="text-5xl md:text-7xl font-black text-white mb-10 leading-tight">Ready to transform your financial future?</h2>
              <p className="text-2xl text-blue-100 mb-12 font-medium max-w-2xl mx-auto">
                Join over 1 million happy customers who have trusted InfinCred for their financial needs.
              </p>
              <button 
                onClick={() => setView('login')}
                className="bg-white text-infincred-blue px-12 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all hover:scale-105 shadow-2xl shadow-blue-900/40"
              >
                Get Started Now
              </button>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
