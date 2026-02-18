import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Mail, 
  Smartphone, 
  PenTool, 
  WifiOff, 
  ShieldCheck 
} from 'lucide-react';
import f1 from '../../assets/f1.png';
import f2 from '../../assets/f2.png';
import f3 from '../../assets/f3.png';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const officeFeatures = [
  {
    icon: LayoutDashboard,
    title: "Dashboard Analytics",
    description: "Real-time view of revenue, active jobs, and team performance."
  },
  {
    icon: Users,
    title: "Staff Management",
    description: "Manage employee schedules, permissions, and roles effortlessly."
  },
  {
    icon: Receipt,
    title: "Automated Financials",
    description: "Invoicing, deposit tracking, and revenue reports on autopilot."
  },
  {
    icon: Mail,
    title: "Smart Notifications",
    description: "System-generated welcome emails, quote reminders, and invoices."
  }
];

const fieldFeatures = [
  {
    icon: Smartphone,
    title: "Mobile Companion",
    description: "Access job details, measurements, and schedules on the go."
  },
  {
    icon: PenTool,
    title: "Digital Sign-offs",
    description: "Capture customer signatures directly on the device instantly."
  },
  {
    icon: WifiOff,
    title: "Offline Capability",
    description: "View job details and update status even when signal is spotty."
  },
  {
    icon: ShieldCheck,
    title: "Photo Evidence",
    description: "Upload 'Before' and 'After' installation photos instantly."
  }
];

const featureScreens = [
  {
    title: "Business Dashboard",
    description: "High-level views of revenue, pipeline, and active jobs so you always know what is happening in the business.",
    image: f1
  },
  {
    title: "User Management",
    description: "Simple control over team members, permissions, and roles, so everyone only sees what they need.",
    image: f2
  },
  {
    title: "Reports",
    description: "Clean visual reports that highlight profitability, trends, and performance across your jobs and teams.",
    image: f3
  }
];

export function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="features" className="py-24 bg-slate-50 dark:bg-slate-950 overflow-hidden scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        <div>
          <div className="text-center mb-16">
            <span className="text-brand-600 font-bold tracking-wider uppercase text-sm bg-brand-100 dark:bg-brand-900/40 px-4 py-1 rounded-full">For Business Owners & Admins</span>
            <h2 className="mt-6 text-3xl md:text-4xl font-bold text-brand-900 dark:text-white">End-to-End Business Command Center</h2>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">Centralize your entire operation. From the first lead to the final invoice, everything is connected.</p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {officeFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="h-full min-h-[260px] border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-900 group overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-400 to-brand-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <CardHeader className="pb-4">
                    <div className="w-14 h-14 rounded-2xl bg-brand-50 flex items-center justify-center mb-4 group-hover:bg-brand-600 transition-colors duration-300 shadow-inner">
                      <feature.icon className="w-7 h-7 text-brand-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-brand-700 transition-colors">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div>
          <div className="text-center mb-16">
            <span className="text-accent-600 font-bold tracking-wider uppercase text-sm bg-accent-100 dark:bg-accent-900/40 px-4 py-1 rounded-full">For Installers & Sales Reps</span>
            <h2 className="mt-6 text-3xl md:text-4xl font-bold text-brand-900 dark:text-white">Field Tech Empowerment</h2>
            <p className="mt-4 text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">Give your team the mobile tools they need to be professional, efficient, and paper-free.</p>
          </div>
          
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {fieldFeatures.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="h-full"
              >
                <Card className="h-full min-h-[260px] border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white dark:bg-slate-900 group overflow-hidden relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-400 to-accent-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                  <CardHeader className="pb-4">
                    <div className="w-14 h-14 rounded-2xl bg-accent-50 flex items-center justify-center mb-4 group-hover:bg-accent-500 transition-colors duration-300 shadow-inner">
                      <feature.icon className="w-7 h-7 text-accent-500 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <CardTitle className="text-xl font-bold text-slate-800 dark:text-white group-hover:text-accent-600 transition-colors">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="space-y-10">
          {featureScreens.map((screen, index) => (
            <motion.div
              key={screen.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="grid grid-cols-1 lg:grid-cols-[minmax(260px,360px)_minmax(0,3fr)] gap-8 items-center"
            >
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-lg relative overflow-visible">
                <div className="hidden lg:block absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-7 h-7 rotate-45 bg-[#0F172A] border-r border-b border-[#020617] dark:bg-gradient-to-br dark:from-[#3B82F6] dark:to-[#1D4ED8] dark:border-transparent dark:shadow-[0_0_24px_rgba(59,130,246,0.7)]" />
                <h3 className="text-2xl font-bold text-brand-900 dark:text-white mb-4">
                  {screen.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-base leading-relaxed">
                  {screen.description}
                </p>
              </div>
              <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 dark:border-slate-800 bg-slate-950/60 h-72 lg:h-80 max-w-3xl w-full mx-auto">
                <img
                  src={screen.image}
                  alt={screen.title}
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
