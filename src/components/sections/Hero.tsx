import { useEffect, useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { useLocation } from 'react-router-dom';
import { db } from '../../lib/firebase';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import img1 from '../../assets/1b.png';
import img2 from '../../assets/2b.png';
import img3 from '../../assets/3b.png';
import img4 from '../../assets/4b.png';
import img5 from '../../assets/5b.png';
import img6 from '../../assets/6b.png';
import img7 from '../../assets/7b.png';
import img8 from '../../assets/8b.png';
import img9 from '../../assets/9b.png';

const heroImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

export function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');
  const [companySize, setCompanySize] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState('');
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + heroImages.length) % heroImages.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % heroImages.length);
  };

  const resetForm = () => {
    setContactName('');
    setPhone('');
    setCompanyName('');
    setEmail('');
    setCompanySize('');
    setBookingTime('');
    setFormError('');
    setFormSuccess('');
  };

  const handleOpenDemo = () => {
    resetForm();
    setIsDemoOpen(true);
  };

  const handleCloseDemo = () => {
    setIsDemoOpen(false);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get('book-demo') === '1') {
      resetForm();
      setIsDemoOpen(true);
    }
  }, [location.search]);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactName || !phone || !companyName || !email || !companySize || !bookingTime) {
      setFormError('Please fill in all fields.');
      setFormSuccess('');
      return;
    }
    try {
      await addDoc(collection(db, 'demoRequests'), {
        contactName,
        phone,
        companyName,
        email,
        companySize,
        bookingTime,
        createdAt: serverTimestamp(),
        status: 'new',
      });
      setFormError('');
      setFormSuccess('Thank you. Your demo request has been received.');
      setContactName('');
      setPhone('');
      setCompanyName('');
      setEmail('');
      setCompanySize('');
      setBookingTime('');
    } catch (error) {
      setFormError('Something went wrong while saving your request. Please try again.');
      setFormSuccess('');
    }
  };

  return (
    <section className="relative pt-12 pb-20 lg:pt-16 lg:pb-28 overflow-hidden bg-brand-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-white border border-brand-200 text-brand-600 text-sm font-semibold mb-6 shadow-sm hover:shadow-md transition-shadow cursor-default">
              The Future of Window Treatment Business Management
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-brand-900 dark:text-white tracking-tight mb-6 leading-tight">
              Manage Your Blinds Business <br className="hidden md:block" />
              <span className="text-brand-500">From Anywhere.</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
              Stop drowning in spreadsheets. BlindsCloud bridges the gap between craftsmanship and technology, helping you scale, organize, and impress customers.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="group" onClick={handleOpenDemo}>
                Book a Demo
                <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>

            <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-slate-500 dark:text-slate-400 mb-16">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 w-4 h-4" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 w-4 h-4" />
                <span>Cancel anytime</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="text-green-500 w-4 h-4" />
                <span>Free setup support</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative mx-auto max-w-5xl"
          >
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white/50 dark:border-slate-800">
              <div className="relative aspect-[16/9] bg-slate-900 px-4 py-3">
                {heroImages.map((src, index) => (
                  <motion.img
                    key={src}
                    src={src}
                    alt={`BlindsCloud dashboard ${index + 1}`}
                    className="absolute inset-0 w-full h-full object-contain"
                    initial={false}
                    animate={{
                      opacity: index === currentIndex ? 1 : 0,
                      scale: index === currentIndex ? 1 : 1.02,
                    }}
                    transition={{ duration: 0.6 }}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={goToPrevious}
              className="absolute inset-y-0 left-4 my-auto h-10 w-10 rounded-full bg-white/80 text-slate-800 dark:bg-slate-800/80 dark:text-slate-100 flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="absolute inset-y-0 right-4 my-auto h-10 w-10 rounded-full bg-white/80 text-slate-800 dark:bg-slate-800/80 dark:text-slate-100 flex items-center justify-center shadow-lg hover:bg-white dark:hover:bg-slate-700 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand-500/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>

      {isDemoOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4">
          <div className="w-full max-w-lg rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border border-slate-200 dark:border-slate-700 p-6 relative">
            <button
              type="button"
              onClick={handleCloseDemo}
              className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              ×
            </button>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 text-left">
              Book a Demo
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mb-2 text-left">
              Share a few details and we will schedule a personalized walkthrough of BlindsCloud tailored to how you sell, schedule, and install blinds.
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mb-5 text-left">
              Most demos take 20–30 minutes and include time for your questions about pricing, onboarding, and how your team can work inside the system day to day.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="text-left">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                  Your name
                </label>
                <input
                  type="text"
                  value={contactName}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => setContactName(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Your full name"
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                  Phone number
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => setPhone(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Best number for the call"
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                  Company name
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => setCompanyName(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="Blinds & Shades Co."
                />
              </div>
              <div className="text-left">
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                  Work email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(event: ChangeEvent<HTMLInputElement>) => setEmail(event.target.value)}
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  placeholder="you@company.com"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                    Company size
                  </label>
                  <select
                    value={companySize}
                    onChange={(event: ChangeEvent<HTMLSelectElement>) => setCompanySize(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  >
                    <option value="">Select size</option>
                    <option value="small">Small</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="large">Large</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-200 mb-1">
                    Preferred time
                  </label>
                  <input
                    type="text"
                    value={bookingTime}
                    onChange={(event: ChangeEvent<HTMLInputElement>) => setBookingTime(event.target.value)}
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    placeholder="e.g. Next Tuesday, 3–5 PM"
                  />
                </div>
              </div>
              {formError && (
                <p className="text-sm text-red-500 text-left">
                  {formError}
                </p>
              )}
              {formSuccess && (
                <p className="text-sm text-emerald-500 text-left">
                  {formSuccess}
                </p>
              )}
              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={handleCloseDemo}
                  className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Cancel
                </button>
                <Button type="submit" size="md" className="px-6">
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
