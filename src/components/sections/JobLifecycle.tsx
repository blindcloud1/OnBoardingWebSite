import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ClipboardCheck, 
  Camera, 
  Calculator, 
  FileSignature, 
  Truck, 
  Star,
  ChevronDown
} from 'lucide-react';
import workImageOne from '../../assets/h1.png';
import workImageTwo from '../../assets/h2.png';

const steps = [
  {
    icon: ClipboardCheck,
    title: "Lead Capture",
    description: "Admin enters details and assigns a consultation task."
  },
  {
    icon: Camera,
    title: "On-Site Visit",
    description: "Sales Rep takes photos and showcases samples."
  },
  {
    icon: Calculator,
    title: "Instant Quote",
    description: "System auto-calculates price with dimensions."
  },
  {
    icon: FileSignature,
    title: "Approval",
    description: "Digital signature and instant deposit invoice."
  },
  {
    icon: Truck,
    title: "Installation",
    description: "Job moves to installation team's calendar."
  },
  {
    icon: Star,
    title: "Completion",
    description: "Final photos, balance collection, and review request."
  }
];

const howItWorksFaqItems = [
  {
    question: 'How does a job move through BlindsCloud?',
    answer:
      'Every job starts as a lead, moves through on-site visit, quote, approval, installation, and completion. Statuses update automatically as your team completes each step.',
  },
  {
    question: 'Can we skip steps that do not apply to us?',
    answer:
      'Yes. Admins can choose which steps your team uses and simply move the job forward when a stage is not needed, keeping the workflow flexible but still organized.',
  },
  {
    question: 'Who sees each step of the lifecycle?',
    answer:
      'Office staff see the full pipeline, while sales reps and installers see only the jobs and actions assigned to them, so everyone stays focused on their work.',
  },
  {
    question: 'What happens if something changes after the quote?',
    answer:
      'You can update measurements, products, or prices at any time. BlindsCloud keeps a history of edits so you always know what changed and who changed it.',
  },
  {
    question: 'How are photos and documents handled?',
    answer:
      'Photos, notes, and documents are attached directly to the job at each stage so installers always have the latest information when they arrive on site.',
  },
  {
    question: 'Does BlindsCloud send updates to customers?',
    answer:
      'Yes. You can send automated emails for quotes, approvals, installation dates, and completion follow-ups so customers always know what is happening next.',
  },
  {
    question: 'Can I see where jobs are getting stuck?',
    answer:
      'The lifecycle view highlights how many jobs are in each stage so you can quickly see bottlenecks, for example quotes waiting for approval or installs waiting to be scheduled.',
  },
];

export function JobLifecycle() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="how-it-works" className="py-24 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-wider uppercase text-sm bg-brand-50 dark:bg-brand-900/40 px-4 py-1.5 rounded-full border border-brand-100 dark:border-brand-800 mb-4 inline-block">
            How It Works
          </span>
          <h2 className="text-3xl font-bold text-brand-900 dark:text-white sm:text-4xl lg:text-5xl mt-4">
            The Perfect Job Lifecycle
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            From the first phone call to the final review, BlindsCloud keeps every step organized and automated.
          </p>
        </div>

        <div className="mt-10 space-y-12">
          <div className="hidden lg:block">
            <div className="relative">
              <div className="absolute top-12 left-0 right-0 h-0.5 bg-slate-100 -z-10 overflow-hidden rounded-full">
                <motion.div 
                  initial={{ width: '0%' }}
                  whileInView={{ width: '100%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: 'easeInOut' }}
                  className="h-full bg-gradient-to-r from-brand-200 via-brand-400 to-brand-200"
                />
              </div>

              <div className="grid grid-cols-[minmax(0,4fr)_minmax(260px,340px)] gap-10 items-start">
                <div className="grid grid-cols-4 gap-8">
                  {steps.map((step, index) => (
                    <motion.div
                      key={step.title}
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.15 }}
                      className="group flex flex-col items-center text-center bg-transparent relative"
                    >
                      <motion.div 
                        whileHover={{ scale: 1.1, rotate: 360 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        className="w-24 h-24 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center mb-6 border-4 border-brand-50 dark:border-slate-800 shadow-lg group-hover:shadow-brand-200/50 group-hover:border-brand-100 transition-all duration-300 relative z-10"
                      >
                        <step.icon className="w-10 h-10 text-brand-600 group-hover:text-brand-700 transition-colors" />
                        <motion.div 
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          transition={{ delay: 0.5 + (index * 0.1), type: 'spring' }}
                          className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-accent-500 text-white flex items-center justify-center font-bold text-sm shadow-md"
                        >
                          {index + 1}
                        </motion.div>
                      </motion.div>
                      
                      <div className="bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 w-full h-full">
                        <h3 className="text-lg font-bold text-brand-900 dark:text-white mb-2">{step.title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex flex-col gap-6">
                  <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 bg-slate-950/40 h-64">
                    <img
                      src={workImageOne}
                      alt="BlindsCloud job workflow screenshot"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 bg-slate-950/40 h-64">
                    <img
                      src={workImageTwo}
                      alt="BlindsCloud installer view screenshot"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile / tablet layout: steps then images below */}
          <div className="lg:hidden space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="group flex flex-col items-center text-center bg-transparent relative"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="w-20 h-20 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center mb-4 border-4 border-brand-50 dark:border-slate-800 shadow-lg group-hover:shadow-brand-200/50 group-hover:border-brand-100 transition-all duration-300 relative z-10"
                  >
                    <step.icon className="w-9 h-9 text-brand-600 group-hover:text-brand-700 transition-colors" />
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      transition={{ delay: 0.5 + (index * 0.1), type: 'spring' }}
                      className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-accent-500 text-white flex items-center justify-center font-bold text-xs shadow-md"
                    >
                      {index + 1}
                    </motion.div>
                  </motion.div>
                  
                  <div className="bg-white dark:bg-slate-900 p-3 rounded-xl shadow-sm border border-slate-100 dark:border-slate-800 group-hover:shadow-md group-hover:-translate-y-1 transition-all duration-300 w-full h-full">
                    <h3 className="text-base font-bold text-brand-900 dark:text-white mb-1">{step.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{step.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 bg-slate-950/40 h-56">
                <img
                  src={workImageOne}
                  alt="BlindsCloud job workflow screenshot"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200 dark:border-slate-800 bg-slate-950/40 h-56">
                <img
                  src={workImageTwo}
                  alt="BlindsCloud installer view screenshot"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-brand-900 dark:text-white">
              Questions about the workflow
            </h3>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Learn how the Perfect Job Lifecycle fits your team in the office and out on installs.
            </p>
          </div>
          <div className="space-y-3">
            {howItWorksFaqItems.map((item, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenIndex((current) => (current === index ? null : index))
                    }
                    className="w-full flex items-center justify-between px-4 md:px-5 py-3 text-left"
                  >
                    <span className="text-sm md:text-base font-medium text-slate-900 dark:text-slate-50">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 dark:text-slate-300 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 md:px-5 pb-3 md:pb-4 text-xs md:text-sm text-slate-600 dark:text-slate-300">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
