import { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Briefcase, Users } from 'lucide-react';

type DocSection = {
  id: string;
  title: string;
  bullets: string[];
};

type DocGroup = {
  id: 'business' | 'employee';
  title: string;
  subtitle: string;
  icon: typeof Briefcase;
  responsibilities: string[];
  sections: DocSection[];
};

export function DocumentationPage() {
  const groups = useMemo<DocGroup[]>(
    () => [
      {
        id: 'business',
        title: 'Business Side',
        subtitle: 'Documentation for business owners and managers using BlindsCloud to run daily operations.',
        icon: Briefcase,
        responsibilities: [
          'Manage business operations',
          'Employee management within the business',
          'Job creation and assignment',
          'Customer relationship management',
          'Business analytics and reporting',
        ],
        sections: [
          {
            id: 'business-dashboard',
            title: 'Dashboard',
            bullets: [
              'Business-specific KPIs and revenue tracking',
              'Job statistics and active jobs overview',
              'Employee performance and monthly performance charts',
            ],
          },
          {
            id: 'business-employee-management',
            title: 'Employee Management',
            bullets: [
              'Create, edit, and deactivate employees',
              'Assign roles and permissions',
              'View employee details and manage access',
            ],
          },
          {
            id: 'business-job-management',
            title: 'Job Management',
            bullets: [
              'Create and edit jobs and assign to employees',
              'Track status (Pending, In Progress, Completed, Cancelled)',
              'Quotation generation, payment tracking, and signature capture',
              'Job history, notes, and workflow management',
            ],
          },
          {
            id: 'business-job-assignment',
            title: 'Job Assignment',
            bullets: [
              'Assign and reassign jobs to employees',
              'View unassigned jobs and track workload',
              'Job scheduling support',
            ],
          },
          {
            id: 'business-calendar',
            title: 'Calendar',
            bullets: [
              'Monthly/weekly views with scheduled jobs',
              'Create new events/jobs and manage schedules',
              'Highlight job dates and view job details quickly',
            ],
          },
          {
            id: 'business-customer-management',
            title: 'Customer Management',
            bullets: [
              'Create, edit, and manage customer contact details',
              'Address management, search, and filtering',
              'Link customers to jobs and view customer history',
            ],
          },
          {
            id: 'business-product-visualizer',
            title: 'Product Visualizer',
            bullets: [
              'Showcase products to customers and share product details',
              'Portfolio gallery and favourites',
              'Add products to quotes',
            ],
          },
          {
            id: 'business-reports',
            title: 'Reports',
            bullets: [
              'Business-specific job and revenue reports',
              'Employee performance reporting',
              'Custom date range reports',
            ],
          },
          {
            id: 'business-subscription',
            title: 'Subscription',
            bullets: [
              'View subscription tier and feature access',
              'Upgrade/downgrade options',
              'Billing information',
            ],
          },
        ],
      },
      {
        id: 'employee',
        title: 'Employee Side',
        subtitle: 'Documentation for installers and field workers completing assigned jobs using BlindsCloud.',
        icon: Users,
        responsibilities: [
          'Execute assigned jobs',
          'Update job status and progress',
          'Capture job photos and documents',
          'Customer communication',
          'Time tracking',
        ],
        sections: [
          {
            id: 'employee-dashboard',
            title: 'Dashboard',
            bullets: [
              "Assigned jobs overview and today's schedule",
              'Job statistics and task completion status',
              'Upcoming jobs at a glance',
            ],
          },
          {
            id: 'employee-jobs-tasks',
            title: 'Jobs & Tasks',
            bullets: [
              'View assigned jobs and update job status',
              'Add job notes, capture photos, and upload documents',
              'Capture measurements and customer signatures',
              'Job completion reporting and workflow completion',
            ],
          },
          {
            id: 'employee-calendar',
            title: 'Calendar',
            bullets: [
              'View assigned job schedule with dates and times',
              'Open job details directly from the calendar',
            ],
          },
          {
            id: 'employee-product-visualizer',
            title: 'Product Visualizer',
            bullets: [
              'View catalog and show products to customers',
              'Share products during customer demonstrations',
            ],
          },
          {
            id: 'employee-emails',
            title: 'Emails',
            bullets: [
              'Email center for customer communication',
              'Use templates and send emails to customers',
            ],
          },
          {
            id: 'employee-notifications',
            title: 'Notifications',
            bullets: [
              'View job assignments and task reminders',
              'Mark notifications as read/unread',
            ],
          },
          {
            id: 'employee-my-account',
            title: 'My Account',
            bullets: [
              'Working hours tracking and time logging',
              'Personal information and account settings',
            ],
          },
        ],
      },
    ],
    []
  );

  const [activeGroupId, setActiveGroupId] = useState<DocGroup['id']>('business');
  const activeGroup = useMemo(
    () => groups.find((g) => g.id === activeGroupId) ?? groups[0],
    [activeGroupId, groups]
  );

  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [activeSectionId, setActiveSectionId] = useState<string>(activeGroup.sections[0]?.id ?? '');

  useEffect(() => {
    const first = activeGroup.sections[0]?.id ?? '';
    setActiveSectionId(first);
    if (first) {
      sectionRefs.current[first]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activeGroupId, activeGroup.sections]);

  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const GroupIcon = activeGroup.icon;

  return (
    <section className="py-20 bg-white dark:bg-slate-950">
      <div className="max-w-7xl ml-0 mr-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-8 md:p-10 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="h-12 w-12 rounded-2xl bg-brand-900 text-white flex items-center justify-center">
              <BookOpen size={22} />
            </div>
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-brand-900 dark:text-white">
                Documentation
              </h1>
              <p className="mt-2 text-slate-600 dark:text-slate-300 max-w-3xl">
                Professional documentation for how BlindsCloud works across different roles. Select a side
                from the sidebar to explore modules and responsibilities.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
          <aside className="lg:col-span-3">
            <div className="lg:sticky lg:top-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-xl bg-brand-900/10 dark:bg-brand-500/10 text-brand-900 dark:text-brand-200 flex items-center justify-center">
                    <GroupIcon size={18} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-brand-900 dark:text-white">{activeGroup.title}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-300">{activeGroup.subtitle}</p>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveGroupId('business')}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold border transition-colors ${
                      activeGroupId === 'business'
                        ? 'bg-brand-900 text-white border-brand-900'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    Business
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveGroupId('employee')}
                    className={`rounded-xl px-3 py-2 text-sm font-semibold border transition-colors ${
                      activeGroupId === 'employee'
                        ? 'bg-brand-900 text-white border-brand-900'
                        : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    Employee
                  </button>
                </div>
              </div>

              <div className="p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
                  Sections
                </p>
                <div className="mt-3 space-y-1">
                  {activeGroup.sections.map((section) => (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => scrollToSection(section.id)}
                      className={`w-full text-left rounded-xl px-3 py-2 text-sm transition-colors ${
                        activeSectionId === section.id
                          ? 'bg-brand-900 text-white'
                          : 'text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
                      }`}
                    >
                      {section.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-9">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
              <div className="p-6 md:p-8 border-b border-slate-200 dark:border-slate-800">
                <h2 className="text-2xl font-bold text-brand-900 dark:text-white">
                  {activeGroup.title}
                </h2>
                <p className="mt-2 text-slate-600 dark:text-slate-300">
                  {activeGroup.subtitle}
                </p>

                <div className="mt-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-5">
                  <p className="text-sm font-semibold text-brand-900 dark:text-white">Core Responsibilities</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                    {activeGroup.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-6 md:p-8 space-y-6">
                {activeGroup.sections.map((section) => (
                  <div
                    key={section.id}
                    ref={(el) => {
                      sectionRefs.current[section.id] = el;
                    }}
                    className="scroll-mt-24 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/40 p-6"
                  >
                    <h3 className="text-lg font-bold text-brand-900 dark:text-white">{section.title}</h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200 list-disc pl-5">
                      {section.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </section>
  );
}
