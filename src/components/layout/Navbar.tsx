import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import logo from '../../assets/BlindCloudLogo.png';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? window.localStorage.getItem('theme') : null;
    if (stored === 'dark' || stored === 'light') {
      setTheme(stored);
      if (stored === 'dark') {
        document.documentElement.classList.add('dark');
      }
    }
  }, []);

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      window.localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      window.localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0F172A]/95 dark:bg-[#0F172A]/95 backdrop-blur-md border-b border-[#1E293B] shadow-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex-shrink-0 flex items-center gap-2">
            <div className="h-9 w-9 rounded-md bg-black overflow-hidden">
              <img src={logo} alt="BlindsCloud logo" className="h-full w-full object-cover" />
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              BlindsCloud
            </span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link
              to="/about"
              className="text-slate-100 hover:text-[#3B82F6] font-medium transition-colors duration-200 relative group"
            >
              About
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#3B82F6] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link
              to="/features"
              className="text-slate-100 hover:text-[#3B82F6] font-medium transition-colors duration-200 relative group"
            >
              Features
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#3B82F6] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link
              to="/how-it-works"
              className="text-slate-100 hover:text-[#3B82F6] font-medium transition-colors duration-200 relative group"
            >
              How it Works
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#3B82F6] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link
              to="/documentation"
              className="text-slate-100 hover:text-[#3B82F6] font-medium transition-colors duration-200 relative group"
            >
              Documentation
              <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-[#3B82F6] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
            </Link>
            <Link to="/?book-demo=1">
              <Button
                size="sm"
                variant="primary"
                className="bg-[#2563EB] hover:bg-[#1D4ED8] text-white border-none shadow-md px-4 py-1.5 h-9"
              >
                Book a Demo
              </Button>
            </Link>
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-full border border-slate-600 text-slate-100 hover:bg-slate-800 flex items-center justify-center transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a 
              href="https://blindscloud.co.uk" 
              className="text-slate-100 hover:text-[#3B82F6] font-medium px-3 py-1.5 rounded-md hover:bg-slate-800 transition-colors"
            >
              Log In
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-100 hover:text-[#3B82F6]"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 right-0 bg-[#0F172A] border-b border-[#1E293B] p-4 space-y-4 shadow-lg animate-in slide-in-from-top-5">
          <Link
            to="/about"
            className="block text-slate-100 hover:text-[#3B82F6] font-medium px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            About
          </Link>
          <Link
            to="/features"
            className="block text-slate-100 hover:text-[#3B82F6] font-medium px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Features
          </Link>
          <Link
            to="/how-it-works"
            className="block text-slate-100 hover:text-[#3B82F6] font-medium px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            How it Works
          </Link>
          <Link
            to="/documentation"
            className="block text-slate-100 hover:text-[#3B82F6] font-medium px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Documentation
          </Link>
          <Link
            to="/?book-demo=1"
            className="block text-slate-100 hover:text-[#3B82F6] font-medium px-2 py-1"
            onClick={() => setIsOpen(false)}
          >
            Book a Demo
          </Link>
          <div className="pt-4 flex flex-col gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              className="w-full inline-flex items-center justify-center rounded-md border border-slate-600 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800 transition-colors"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} className="mr-2" />
                  Light Theme
                </>
              ) : (
                <>
                  <Moon size={16} className="mr-2" />
                  Dark Theme
                </>
              )}
            </button>
            <a 
              href="https://blindscloud.co.uk"
              className="w-full inline-flex items-center justify-center rounded-md border border-slate-600 px-3 py-2 text-sm font-medium text-slate-100 hover:bg-slate-800 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              Log In
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
