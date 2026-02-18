import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-brand-100 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/40 text-xs font-semibold tracking-wide uppercase text-brand-600">
            About BlindsCloud
          </span>
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-900 dark:text-white">
            Built For Window Treatment Teams Who Want To Grow
          </h2>
          <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
            BlindsCloud is a modern operating system for blinds and shutter businesses, bringing office staff and installers together in one place so nothing falls through the cracks.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-brand-900 dark:text-white mb-3">
              Our Mission
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Help window treatment companies move off paperwork and disconnected tools by giving them one simple system that handles jobs, schedules, photos, invoices, and communication.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-brand-900 dark:text-white mb-3">
              Our Vision
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              Create the most trusted workflow platform for the blinds industry, where every quote, measurement, installation, and follow-up is tracked automatically and teams can focus on great customer experiences.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-8 shadow-sm"
          >
            <h3 className="text-xl font-semibold text-brand-900 dark:text-white mb-3">
              Our Team
            </h3>
            <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
              BlindsCloud is built by product designers and tradespeople who know the realities of quoting in living rooms, juggling installers, and keeping every order on track.
            </p>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center shadow-sm">
            <p className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Years in window treatment industry
            </p>
            <p className="mt-3 text-3xl font-extrabold text-brand-900 dark:text-white">
              10+
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center shadow-sm">
            <p className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Jobs tracked per month
            </p>
            <p className="mt-3 text-3xl font-extrabold text-brand-900 dark:text-white">
              5,000+
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 text-center shadow-sm">
            <p className="text-xs font-semibold tracking-wide uppercase text-slate-500 dark:text-slate-400">
              Countries served
            </p>
            <p className="mt-3 text-3xl font-extrabold text-brand-900 dark:text-white">
              3+
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

