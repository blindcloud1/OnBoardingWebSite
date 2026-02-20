import { motion } from 'framer-motion';

export function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm text-left">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-brand-900 dark:text-white">
              About Us
            </h2>
            <p className="mt-4 text-base md:text-lg text-slate-600 dark:text-slate-300">
              We specialise in providing blinds and shutter businesses with a complete software platform
              for quoting, scheduling, installation, and after-care. BlindsCloud is designed to streamline
              your entire job lifecycle, so every window covering is delivered exactly to your clients&apos;
              requirements while your team manages inventory, orders, and communication from one place.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-brand-900 p-8 shadow-sm text-left text-slate-100">
            <h3 className="text-xl sm:text-2xl font-semibold mb-4 text-white">
              What BlindsCloud Helps You With
            </h3>

            <div className="sm:hidden space-y-4 text-sm">
              <div>
                <p className="font-semibold text-white">Quoting & Invoicing</p>
                <p className="mt-1 text-brand-100/80">
                  Build accurate quotes, convert them to jobs, and send invoices from a single system.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Scheduling & Calendars</p>
                <p className="mt-1 text-brand-100/80">
                  Plan surveys and installs with shared calendars so every team member knows where to be.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Production & Fitting</p>
                <p className="mt-1 text-brand-100/80">
                  Track every job from made-to-measure production through to fitting, with photos and notes.
                </p>
              </div>
              <div>
                <p className="font-semibold text-white">Stock & Purchasing</p>
                <p className="mt-1 text-brand-100/80">
                  Keep on top of fabrics, components, and supplier orders so you never miss a deadline.
                </p>
              </div>
            </div>

            <div className="hidden sm:grid grid-cols-3 grid-rows-3 gap-4 items-center text-sm">
              <div className="col-span-3 row-start-1 flex justify-center">
                <div className="max-w-xs text-center">
                  <p className="font-semibold text-white">Quoting & Invoicing</p>
                  <p className="mt-1 text-brand-100/80">
                    Build accurate quotes, convert them to jobs, and send invoices from a single system.
                  </p>
                </div>
              </div>

              <div className="col-start-1 row-start-2 flex justify-center">
                <div className="max-w-xs text-left">
                  <p className="font-semibold text-white">Despatch & Fitting</p>
                  <p className="mt-1 text-brand-100/80">
                    Coordinate installers, capture site photos, and keep every fitting on schedule.
                  </p>
                </div>
              </div>

              <div className="col-start-2 row-start-2 flex justify-center">
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-brand-500 via-brand-400 to-brand-700 flex items-center justify-center shadow-lg border border-brand-200/40">
                  <span className="text-3xl font-extrabold text-white">BC</span>
                </div>
              </div>

              <div className="col-start-3 row-start-2 flex justify-center">
                <div className="max-w-xs text-left">
                  <p className="font-semibold text-white">Scheduling & Calendars</p>
                  <p className="mt-1 text-brand-100/80">
                    Plan surveys and installs with shared calendars so every team member knows where to be.
                  </p>
                </div>
              </div>

              <div className="col-span-3 row-start-3 flex justify-center">
                <div className="max-w-xl text-center">
                  <p className="font-semibold text-white">Stock & Purchasing</p>
                  <p className="mt-1 text-brand-100/80">
                    Keep on top of fabrics, components, and supplier orders so you never miss a deadline.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
