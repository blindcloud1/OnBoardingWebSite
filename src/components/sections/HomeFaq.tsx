import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const homeFaqItems = [
  {
    question: 'Who is BlindsCloud designed for?',
    answer:
      'BlindsCloud is built specifically for blinds, shutters, and curtains businesses that want one system for office staff, sales reps, and installers.',
  },
  {
    question: 'Can small teams start with BlindsCloud?',
    answer:
      'Yes. The Basic Plan is ideal for 1–2 users who want to manage quotes, jobs, and customers in a more organized way without a big learning curve.',
  },
  {
    question: 'Do installers need a laptop to use BlindsCloud?',
    answer:
      'No. Installers and sales reps can use the mobile-friendly interface on their phones or tablets to view jobs, upload photos, and collect signatures.',
  },
  {
    question: 'Can I track every job from lead to installation?',
    answer:
      'Yes. BlindsCloud follows a clear job lifecycle from lead capture to completion, with statuses and tasks so you always know what is happening next.',
  },
  {
    question: 'Does BlindsCloud help reduce mistakes on site?',
    answer:
      'Yes. Photos, measurements, and job notes stay attached to each job so installers see exactly what was quoted and approved by the customer.',
  },
  {
    question: 'How quickly can my team get set up?',
    answer:
      'Most teams can add products, invite users, and start tracking jobs in a single day. Our support team can guide you during your first setup.',
  },
  {
    question: 'What if my team grows later?',
    answer:
      'You can upgrade to Professional or Enterprise at any time when you hire more staff, add locations, or need advanced reporting and automation.',
  },
];

export function HomeFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-20 bg-brand-950/80 text-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-10">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-300">
            Questions
          </p>
          <h2 className="mt-3 text-2xl md:text-3xl font-bold tracking-tight">
            Answers for Blinds & Shutters Teams
          </h2>
          <p className="mt-3 text-sm md:text-base text-brand-100/80 max-w-2xl mx-auto">
            A quick overview of how BlindsCloud fits into your day-to-day work, from the
            office to the installation van.
          </p>
        </div>

        <div className="space-y-3">
          {homeFaqItems.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.question}
                className="rounded-2xl border border-brand-700/60 bg-brand-900/70 shadow-sm"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenIndex((current) => (current === index ? null : index))
                  }
                  className="w-full flex items-center justify-between px-4 md:px-5 py-3 md:py-3.5 text-left"
                >
                  <span className="text-sm md:text-base font-medium text-brand-50">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-brand-200 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-4 md:px-5 pb-3 md:pb-4 text-xs md:text-sm text-brand-100/90">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

