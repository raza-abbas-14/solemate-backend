import { useState } from 'react';
import { Sparkles, Store, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { HeroSection } from '@/sections/customer/HeroSection';
import { DesignStudio } from '@/sections/customer/DesignStudio';
import { HowItWorks } from '@/sections/customer/HowItWorks';
import { Features } from '@/sections/customer/Features';
import { VendorLogin } from '@/sections/vendor/VendorLogin';
import { VendorDashboard } from '@/sections/vendor/VendorDashboard';
import { useDesignStore } from '@/hooks/useDesignStore';
import { useVendorStore } from '@/hooks/useVendorStore';
import './App.css';

type ViewMode = 'customer' | 'vendor';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('customer');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const designStore = useDesignStore();
  const vendorStore = useVendorStore();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                SoleMate AI
              </span>
            </div>

            {/* Desktop Navigation */}
            {viewMode === 'customer' && (
              <div className="hidden md:flex items-center gap-8">
                <button 
                  onClick={() => scrollToSection('hero')}
                  className="text-slate-600 hover:text-amber-600 transition-colors font-medium"
                >
                  Home
                </button>
                <button 
                  onClick={() => scrollToSection('design-studio')}
                  className="text-slate-600 hover:text-amber-600 transition-colors font-medium"
                >
                  Design Studio
                </button>
                <button 
                  onClick={() => scrollToSection('how-it-works')}
                  className="text-slate-600 hover:text-amber-600 transition-colors font-medium"
                >
                  How It Works
                </button>
                <button 
                  onClick={() => scrollToSection('features')}
                  className="text-slate-600 hover:text-amber-600 transition-colors font-medium"
                >
                  Features
                </button>
              </div>
            )}

            {/* View Toggle & CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => setViewMode(viewMode === 'customer' ? 'vendor' : 'customer')}
                className="flex items-center gap-2 text-slate-600 hover:text-amber-600"
              >
                <Store className="w-4 h-4" />
                {viewMode === 'customer' ? 'Vendor Portal' : 'Customer View'}
              </Button>
              
              {viewMode === 'customer' && (
                <Button 
                  onClick={() => scrollToSection('design-studio')}
                  className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Start Designing
                </Button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-slate-600" />
              ) : (
                <Menu className="w-6 h-6 text-slate-600" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && viewMode === 'customer' && (
          <div className="md:hidden bg-white border-t border-slate-200">
            <div className="px-4 py-4 space-y-3">
              <button 
                onClick={() => scrollToSection('hero')}
                className="block w-full text-left py-2 text-slate-600 hover:text-amber-600"
              >
                Home
              </button>
              <button 
                onClick={() => scrollToSection('design-studio')}
                className="block w-full text-left py-2 text-slate-600 hover:text-amber-600"
              >
                Design Studio
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="block w-full text-left py-2 text-slate-600 hover:text-amber-600"
              >
                How It Works
              </button>
              <button 
                onClick={() => scrollToSection('features')}
                className="block w-full text-left py-2 text-slate-600 hover:text-amber-600"
              >
                Features
              </button>
              <Button
                variant="ghost"
                onClick={() => {
                  setViewMode(viewMode === 'customer' ? 'vendor' : 'customer');
                  setMobileMenuOpen(false);
                }}
                className="w-full justify-start"
              >
                <Store className="w-4 h-4 mr-2" />
                {viewMode === 'customer' ? 'Vendor Portal' : 'Customer View'}
              </Button>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        {viewMode === 'customer' ? (
          <>
            <section id="hero">
              <HeroSection onStartDesigning={() => scrollToSection('design-studio')} />
            </section>
            <section id="design-studio">
              <DesignStudio designStore={designStore} />
            </section>
            <section id="how-it-works">
              <HowItWorks />
            </section>
            <section id="features">
              <Features />
            </section>
          </>
        ) : (
          <>
            {!vendorStore.isAuthenticated ? (
              <VendorLogin onLogin={vendorStore.login} onBack={() => setViewMode('customer')} />
            ) : (
              <VendorDashboard 
                vendorStore={vendorStore} 
                onBack={() => setViewMode('customer')}
              />
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <span className="text-lg font-bold">SoleMate AI</span>
              </div>
              <p className="text-slate-400 text-sm">
                Revolutionizing Pakistani women's footwear through AI-powered customization.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><button onClick={() => scrollToSection('design-studio')} className="hover:text-amber-400">Design Studio</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-amber-400">How It Works</button></li>
                <li><button onClick={() => setViewMode('vendor')} className="hover:text-amber-400">Vendor Portal</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li>hello@solemate.ai</li>
                <li>+92 300 1234567</li>
                <li>Lahore, Pakistan</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <span className="text-sm">IG</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <span className="text-sm">FB</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-amber-600 transition-colors">
                  <span className="text-sm">TW</span>
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500 text-sm">
            © 2024 SoleMate AI. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
