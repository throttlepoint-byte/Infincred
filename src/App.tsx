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
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-sm py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-12">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 bg-infincred-dark rounded-xl flex items-center justify-center group-hover:rotate-12 transition-transform duration-300">
                <span className="text-white font-black text-xl">If</span>
              </div>
              <span className="text-2xl font-black text-infincred-dark tracking-tighter">InfinCred</span>
            </div>
            <div className="hidden lg:flex items-center space-x-8">
              <a href="#" className="text-sm font-bold text-gray-500 hover:text-infincred-dark transition-colors">Solutions</a>
              <a href="#" className="text-sm font-bold text-gray-500 hover:text-infincred-dark transition-colors">Company</a>
              <a href="#" className="text-sm font-bold text-gray-500 hover:text-infincred-dark transition-colors">Resources</a>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <button onClick={onLoginClick} className="text-sm font-bold text-infincred-dark hover:opacity-70 transition-opacity">Sign In</button>
            <button onClick={onLoginClick} className="bg-infincred-dark text-white px-6 py-3 rounded-xl font-bold text-sm hover:shadow-xl hover:shadow-black/10 transition-all active:scale-95">
              Get Started
            </button>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-infincred-dark">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Hero = ({ onApplyClick, onEligibilityClick }: { onApplyClick: () => void, onEligibilityClick: () => void }) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-full text-infincred-blue font-bold text-xs uppercase tracking-widest mb-8">
              <ShieldCheck className="w-4 h-4" /> Trusted by 1M+ Indians
            </div>
            <h1 className="text-7xl lg:text-9xl font-black text-infincred-dark leading-[0.9] tracking-tighter mb-8">
              Borrow with <br />
              <span className="vibrant-text italic">Confidence.</span>
            </h1>
            <p className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-medium">
              Experience the future of finance. New-age tech and analytics-driven NBFC offering tailored loans for your dreams.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={onApplyClick}
                className="btn-primary text-lg group"
              >
                Apply for Loan 
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={onEligibilityClick}
                className="btn-secondary text-lg"
              >
                Check Eligibility
              </button>
            </div>
            
            <div className="mt-16 grid grid-cols-3 gap-8 pt-12 border-t border-gray-100">
              <div>
                <p className="text-3xl font-black text-infincred-dark">₹10k+</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Disbursed</p>
              </div>
              <div>
                <p className="text-3xl font-black text-infincred-dark">24h</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Approval</p>
              </div>
              <div>
                <p className="text-3xl font-black text-infincred-dark">100%</p>
                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Digital</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-blue-900/20 rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=2070&auto=format&fit=crop" 
                alt="Finance" 
                className="w-full h-[600px] object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-infincred-dark/60 to-transparent"></div>
              <div className="absolute bottom-12 left-12 right-12">
                <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 text-white">
                  <p className="text-sm font-bold opacity-80 mb-2">Instant Approval</p>
                  <p className="text-2xl font-black">"Got my business loan approved in under 12 hours. Truly seamless!"</p>
                  <div className="flex items-center gap-3 mt-4">
                    <div className="w-8 h-8 bg-blue-500 rounded-full"></div>
                    <p className="text-sm font-bold">Rajesh Kumar, Entrepreneur</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-infincred-blue/10 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-12 -left-12 w-64 h-64 bg-vibrant-purple/10 rounded-full blur-3xl animate-pulse"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const ProductCard = ({ icon: Icon, title, description, onApply, color, image }: any) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="bg-white rounded-[3rem] border border-gray-100 shadow-xl shadow-gray-200/50 group transition-all overflow-hidden"
  >
    <div className="h-48 overflow-hidden relative">
      <img src={image} alt={title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-white to-transparent"></div>
      <div className={`absolute bottom-4 left-8 w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
        <Icon className="w-7 h-7" />
      </div>
    </div>
    <div className="p-8 pt-4">
      <h3 className="text-2xl font-black mb-3 text-gray-900 tracking-tight">{title}</h3>
      <p className="text-gray-500 mb-8 font-medium leading-relaxed line-clamp-2">{description}</p>
      <button 
        onClick={onApply}
        className="w-full py-4 bg-gray-50 text-infincred-dark rounded-2xl font-black flex items-center justify-center gap-2 group-hover:bg-infincred-dark group-hover:text-white transition-all"
      >
        Apply Now <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  </motion.div>
);

const ProductGrid = ({ onApply }: { onApply: () => void }) => {
  const products = [
    {
      icon: User,
      title: "Personal Loans",
      description: "Tailored financial solutions for your personal needs, from home renovation to medical emergencies.",
      color: "bg-blue-600",
      image: "https://images.unsplash.com/photo-1573163281530-5be9c89b997e?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: GraduationCap,
      title: "Education Loans",
      description: "Invest in your future with our flexible student loans covering tuition, living expenses, and more.",
      color: "bg-purple-600",
      image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: Briefcase,
      title: "Business Loans",
      description: "Fuel your business growth with our quick and hassle-free working capital and expansion loans.",
      color: "bg-teal-600",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop"
    },
    {
      icon: Home,
      title: "Loan Against Property",
      description: "Unlock the value of your property with our flexible secured loan options.",
      color: "bg-emerald-600",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2073&auto=format&fit=crop"
    },
    {
      icon: Building2,
      title: "School Financing",
      description: "Specialized infrastructure and working capital loans for educational institutions.",
      color: "bg-pink-600",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
    },
    {
      icon: Globe,
      title: "Embedded Financing",
      description: "Seamlessly integrate credit into your platform with our advanced API solutions.",
      color: "bg-cyan-600",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-32 bg-slate-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-50 rounded-full blur-3xl opacity-50"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-5xl lg:text-7xl font-black mb-6 text-infincred-dark tracking-tighter">Financial Solutions for <span className="vibrant-text italic">Every Need.</span></h2>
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
              image={product.image}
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
      link: "#",
      image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop"
    },
    {
      title: "Former Standard Chartered CFO joins InfinCred Finance",
      source: "Economic Times",
      date: "Feb 12, 2024",
      link: "#",
      image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "How InfinCred views the issue of peer recognition",
      source: "BW People",
      date: "Feb 10, 2024",
      link: "#",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <div>
            <h2 className="text-5xl lg:text-7xl font-black mb-6 text-infincred-dark tracking-tighter">In The <span className="vibrant-text italic">News.</span></h2>
            <p className="text-xl text-gray-500 font-medium">Stay updated with the latest happenings at InfinCred.</p>
          </div>
          <button className="flex items-center gap-3 text-infincred-dark font-black text-lg hover:gap-5 transition-all group">
            View All News <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {news.map((item, index) => (
            <motion.a 
              key={index}
              href={item.link}
              whileHover={{ y: -10 }}
              className="group flex flex-col rounded-[3rem] bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/5 transition-all overflow-hidden"
            >
              <div className="h-48 overflow-hidden">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="p-10 flex flex-col flex-grow">
                <p className="text-xs font-black text-infincred-blue uppercase tracking-[0.2em] mb-4">{item.source}</p>
                <h3 className="text-2xl font-black mb-6 text-gray-900 leading-tight group-hover:text-infincred-blue transition-colors">{item.title}</h3>
                <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-200">
                  <span className="text-sm text-gray-400 font-bold">{item.date}</span>
                  <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-infincred-blue transition-colors" />
                </div>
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
