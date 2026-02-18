import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '../ui/Button';
import logo from '../../assets/BlindCloudLogo.jpeg';

export function Footer() {
  return (
    <footer className="bg-brand-900 text-slate-300 dark:text-slate-300 py-8 border-t border-brand-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6 items-start">
          <div className="col-span-1 md:col-span-2 flex items-start gap-3">
            <div className="h-9 w-9 rounded-md bg-black overflow-hidden mt-1">
              <img src={logo} alt="BlindsCloud logo" className="h-full w-full object-cover" />
            </div>
            <div>
              <span className="text-lg font-semibold text-white mb-2 block">BlindsCloud</span>
              <p className="max-w-xs text-sm leading-relaxed">
                The all-in-one operating system designed specifically for the blinds, shutters, and curtains industry.
              </p>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/features" className="hover:text-white transition-colors">Features</Link></li>
              <li><Link to="/pricing" className="hover:text-white transition-colors">Pricing</Link></li>
              <li><Link to="/security" className="hover:text-white transition-colors">Security</Link></li>
              <li><Link to="/changelog" className="hover:text-white transition-colors">Changelog</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/?book-demo=1" className="hover:text-white transition-colors">Contact</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
            <div className="mt-4 space-y-1 text-sm">
              <p>
                Email:{' '}
                <a href="mailto:support@blindscloud.co.uk" className="text-brand-100 hover:text-white">
                  support@blindscloud.co.uk
                </a>
              </p>
              <p>
                WhatsApp:{' '}
                <a
                  href="https://wa.me/441234567890"
                  target="_blank"
                  rel="noreferrer"
                  className="text-brand-100 hover:text-white"
                >
                  +44 1234 567890
                </a>
              </p>
            </div>
          </div>
        </div>
        
        <div className="pt-6 border-t border-brand-800 flex flex-col md:flex-row justify-between items-center text-xs md:text-sm">
          <p>&copy; {new Date().getFullYear()} BlindsCloud. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            {/* Social icons could go here */}
          </div>
        </div>
      </div>
    </footer>
  );
}

export function CTA() {
  const navigate = useNavigate();

  return (
    <section className="py-24 bg-brand-900 text-center relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight"
        >
          Ready to Transform Your Business?
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-xl text-brand-100 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Modernize your workflow, eliminate paperwork, and wow your customers today.
        </motion.p>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-5 justify-center"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button size="lg" variant="primary" className="w-full sm:w-auto bg-accent-500 hover:bg-accent-600 text-white border-none shadow-lg shadow-accent-500/30 text-lg px-8 py-6 h-auto">
              Get Started Now
            </Button>
          </motion.div>
          <motion.div
             whileHover={{ scale: 1.05 }}
             whileTap={{ scale: 0.95 }}
          >
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 hover:border-white text-lg px-8 py-6 h-auto"
              onClick={() => navigate('/?book-demo=1')}
            >
              Contact Sales
            </Button>
          </motion.div>
        </motion.div>
        <p className="mt-8 text-sm text-brand-300/70">
          No credit card required. Cancel anytime.
        </p>
      </div>

      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <motion.div 
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
            rotate: [0, 90, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity,
            ease: "linear" 
          }}
          className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-brand-800/30 rounded-full blur-3xl" 
        />
        <motion.div 
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.15, 0.1],
            x: [0, 50, 0]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
          className="absolute top-1/4 -right-20 w-[600px] h-[600px] bg-accent-900/20 rounded-full blur-3xl" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 to-transparent" />
      </div>
    </section>
  );
}
