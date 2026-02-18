import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, ChevronDown } from 'lucide-react';
import { Button } from '../ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card';

const plans = [
  {
    name: 'Basic Plan',
    price: '£74.99',
    description: 'For small teams getting started with BlindsCloud.',
    features: [
      'Up to 1 employee',
      'Up to 2 business users',
      'Up to 50 products',
      'Up to 500 emails per month',
      'Up to 50 jobs per month',
      'Priority support',
      'Advanced reports',
      'Custom branding',
    ],
    highlight: false,
  },
  {
    name: 'Professional',
    price: '£79.99',
    description: 'For growing businesses that need more flexibility.',
    features: [
      'Up to 25 employees',
      'Unlimited business users',
      'Unlimited products',
      'Unlimited emails per month',
      'Up to 200 jobs per month',
      'Priority support',
      'Advanced reports',
      'API access',
      'Custom branding',
    ],
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: '£199.99',
    description: 'Unlimited power for large organizations.',
    features: [
      'Up to 999999 employees',
      'Unlimited business users',
      'Unlimited products',
      'Unlimited emails per month',
      'Up to 999999 jobs per month',
      '24/7 support',
      'Custom features',
      'Dedicated account manager',
      'White label',
    ],
    highlight: false,
  },
];

type PlanCell = boolean | string;

const featureRows: {
  label: string;
  starter: PlanCell;
  growth: PlanCell;
  enterprise: PlanCell;
}[] = [
  {
    label: 'Employees',
    starter: 'Up to 1 employee',
    growth: 'Up to 25 employees',
    enterprise: 'Up to 999999 employees',
  },
  {
    label: 'Business users',
    starter: 'Up to 2 business users',
    growth: 'Unlimited business users',
    enterprise: 'Unlimited business users',
  },
  {
    label: 'Products',
    starter: 'Up to 50 products',
    growth: 'Unlimited products',
    enterprise: 'Unlimited products',
  },
  {
    label: 'Emails per month',
    starter: 'Up to 500 emails',
    growth: 'Unlimited emails',
    enterprise: 'Unlimited emails',
  },
  {
    label: 'Jobs per month',
    starter: 'Up to 50 jobs',
    growth: 'Up to 200 jobs',
    enterprise: 'Up to 999999 jobs',
  },
  {
    label: 'Support',
    starter: 'Priority support',
    growth: 'Priority support',
    enterprise: '24/7 support',
  },
];

const faqs = [
  {
    question: 'Is there a long-term contract?',
    answer:
      'No. All BlindsCloud plans are billed month-to-month and you can cancel at any time without penalties.',
  },
  {
    question: 'Can I change my plan later?',
    answer:
      'Yes. You can upgrade or downgrade between Starter, Growth, and Enterprise at any time. Changes take effect on your next billing cycle.',
  },
  {
    question: 'What counts as a user?',
    answer:
      'A user is any team member who can log in to BlindsCloud, such as admins, sales reps, and installers.',
  },
  {
    question: 'Do you charge per location or per device?',
    answer:
      'Pricing is per account and per user, not per device. Your team can log in from phones, tablets, or desktops without extra device fees.',
  },
  {
    question: 'Is my data safe and backed up?',
    answer:
      'Yes. We use encrypted, cloud-hosted infrastructure with automated backups so your jobs, photos, and customer data stay protected.',
  },
];

export function Pricing() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const renderCell = (value: PlanCell) => {
    if (value === true) {
      return <Check className="w-5 h-5 mx-auto text-emerald-500" />;
    }
    if (value === false) {
      return <X className="w-5 h-5 mx-auto text-slate-400 dark:text-slate-500" />;
    }
    return (
      <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">
        {value}
      </span>
    );
  };

  return (
    <section id="pricing" className="py-24 bg-white dark:bg-slate-950 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-brand-600 font-bold tracking-wider uppercase text-sm bg-brand-50 dark:bg-brand-900/40 px-4 py-1.5 rounded-full border border-brand-100 dark:border-brand-800 mb-4 inline-block">
            Pricing
          </span>
          <h2 className="text-3xl font-bold text-brand-900 dark:text-white sm:text-4xl lg:text-5xl mt-4">
            Simple, Transparent Pricing
          </h2>
          <p className="mt-4 text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            Choose the plan that fits your business size and needs. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className={`h-full relative flex flex-col bg-white dark:bg-slate-900 ${plan.highlight ? 'border-accent-500 shadow-xl scale-105 z-10' : 'border-slate-200 dark:border-slate-700 shadow-md hover:shadow-lg'}`}>
                {plan.highlight && (
                  <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md">
                    Most Popular
                  </div>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-bold text-brand-900 dark:text-white">{plan.name}</CardTitle>
                  <div className="mt-4 flex items-baseline justify-center">
                    <span className="text-4xl font-extrabold text-brand-900 dark:text-white">{plan.price}</span>
                    {plan.price !== "Custom" && (
                      <span className="text-slate-500 dark:text-slate-300 ml-1">/month</span>
                    )}
                  </div>
                  <p className="mt-2 text-sm text-slate-500 dark:text-slate-300">
                    {plan.description}
                  </p>
                </CardHeader>
                <CardContent className="flex-1 flex flex-col mt-6">
                  <ul className="space-y-4 mb-8 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-accent-500 mr-2 flex-shrink-0" />
                        <span className="text-slate-600 dark:text-slate-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button 
                    className={`w-full ${plan.highlight ? 'bg-accent-500 hover:bg-accent-600 text-white' : 'bg-brand-50 dark:bg-slate-800 text-brand-900 dark:text-white hover:bg-brand-100 dark:hover:bg-slate-700'}`}
                  >
                    {plan.price === "Custom" ? "Contact Sales" : "Start Free Trial"}
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-brand-900 dark:text-white text-center">
            Compare plans by feature
          </h3>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 text-center">
            See exactly what is included in each plan before you choose.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-50 dark:bg-slate-800/70">
                <tr>
                  <th className="py-3 px-4 text-left text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                    Feature
                  </th>
                  <th className="py-3 px-4 text-center text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                    Basic
                  </th>
                  <th className="py-3 px-4 text-center text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                    Professional
                  </th>
                  <th className="py-3 px-4 text-center text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody>
                {featureRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t border-slate-100 dark:border-slate-800 even:bg-slate-50/60 dark:even:bg-slate-900/60"
                  >
                    <td className="py-3 px-4 text-sm font-medium text-slate-800 dark:text-slate-100">
                      {row.label}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {renderCell(row.starter)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {renderCell(row.growth)}
                    </td>
                    <td className="py-3 px-4 text-center">
                      {renderCell(row.enterprise)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-16 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-brand-900 dark:text-white text-center">
            Pricing questions
          </h3>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 text-center">
            Answers to the most common questions about BlindsCloud plans.
          </p>
          <div className="mt-6 space-y-4">
            {faqs.map((item, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqIndex((current) =>
                        current === index ? null : index
                      )
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 dark:text-slate-300 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 text-sm text-slate-600 dark:text-slate-300">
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
