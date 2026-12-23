import React from 'react';
import { Check, Compass, ShieldCheck, BookOpenCheck, GraduationCap } from 'lucide-react';
import { PageRoute, PROCESS_STEPS } from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface ApproachPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const ApproachPage: React.FC<ApproachPageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[540px] rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7] flex flex-col justify-between">
          <img
            src="/images/destinations.jpg"
            alt="Clear pathway to study abroad across UK, USA, Canada, and Australia"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,41,58,0.42) 0%, rgba(22,41,58,0.62) 55%, rgba(22,41,58,0.92) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'Approach' },
                ]}
              />
            </div>

            <div className="text-center max-w-[780px] mx-auto pt-20 pb-4">
              <BlurRevealHeading
                as="h1"
                trigger="mount"
                baseDelay={0.14}
                segments={[
                  { text: 'A structured path to studying' },
                  { text: 'abroad.', italic: true },
                ]}
                className="text-[38px] sm:text-[64px] font-normal leading-[1.03] tracking-[-0.038em] text-[#F7F1E7] mb-5"
              />
              <RevealItem trigger="mount" delay={0.34}>
                <p className="text-[15.5px] leading-[1.55] text-[#F7F1E7]/85 max-w-[540px] mx-auto mb-8">
                  Four clear phases designed for Vadodara students — from counselling and IELTS
                  guidance to university admissions and visa filing.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {['1 Counsel', '2 Prepare Exams', '3 Apply', '4 File Visa'].map((step, i) => (
                    <React.Fragment key={step}>
                      <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16293A]/70 backdrop-blur-md border border-white/20 text-[12.5px] text-[#F7F1E7]">
                        <span className="w-2 h-2 rounded-full bg-[#E0A92F]" />
                        {step}
                      </span>
                      {i < 3 && (
                        <span className="text-white/45 text-[12px] hidden sm:inline">→</span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </RevealItem>
            </div>
          </div>
        </div>
      </section>

      {/* (01) PRINCIPLES — 4 Cards */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                (01) PRINCIPLES
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'What guides every' },
                { text: 'application.', italic: true },
              ]}
              className="text-[34px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#565C5F] max-w-[380px]">
                Every stage focuses on clarity for students and families across Vadodara targeting
                UK, USA, Canada, and Australia.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              num: '01.',
              icon: <Compass className="w-4 h-4" />,
              title: 'Profile-first counselling',
              desc: 'Country and course shortlists built around your academics, goals, and family budget.',
              dark: true,
            },
            {
              num: '02.',
              icon: <BookOpenCheck className="w-4 h-4" />,
              title: 'Focused IELTS guidance',
              desc: 'Clear score targets and structured exam schedules timed ahead of intake deadlines.',
              dark: false,
            },
            {
              num: '03.',
              icon: <GraduationCap className="w-4 h-4" />,
              title: 'Careful admissions filing',
              desc: 'Thorough SOP, LOR, and transcript checks before every university portal submission.',
              dark: false,
            },
            {
              num: '04.',
              icon: <ShieldCheck className="w-4 h-4" />,
              title: 'Organized visa checklists',
              desc: 'Step-by-step financial document review and visa interview preparation.',
              dark: false,
            },
          ].map((card, idx) => (
            <RevealItem key={card.num} delay={idx * 0.07} y={14}>
              <div
                className={`rounded-[18px] p-7 min-h-[270px] flex flex-col justify-between ${
                  card.dark
                    ? 'bg-[#16293A] text-[#F7F1E7]'
                    : 'bg-white text-[#1D2122] border border-[#16293A]/10'
                }`}
              >
                <div className="flex items-start justify-between">
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center ${
                      card.dark ? 'bg-white/12 text-[#F7F1E7]' : 'bg-[#EFE6D8] text-[#16293A]'
                    }`}
                  >
                    {card.icon}
                  </span>
                  <span
                    className={`text-[12px] font-semibold ${
                      card.dark ? 'text-[#E0A92F]' : 'text-[#8A5A3B]'
                    }`}
                  >
                    {card.num}
                  </span>
                </div>
                <div className="pt-10">
                  <h3 className="text-[19px] font-normal tracking-[-0.02em] mb-2.5">
                    {card.title}
                  </h3>
                  <p
                    className={`text-[13.5px] leading-[1.55] ${
                      card.dark ? 'text-[#F7F1E7]/80' : 'text-[#565C5F]'
                    }`}
                  >
                    {card.desc}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (02) PROCESS STEPS — Full-Width Dark Ink Card */}
      <section className="px-2 sm:px-3 pb-16">
        <div className="rounded-[22px] bg-[#16293A] text-[#F7F1E7] px-5 sm:px-10 py-16 sm:py-20">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E0A92F] mb-3">
                    (02) PROCESS STEPS
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'Four clear' },
                    { text: 'stages.', italic: true },
                  ]}
                  className="text-[34px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-[#F7F1E7]/80 max-w-[380px]">
                    Each stage ends with clear deliverables so Vadodara students and parents stay
                    informed throughout the journey.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="divide-y divide-white/15">
              {PROCESS_STEPS.map((phase, idx) => (
                <RevealItem key={phase.num} delay={idx * 0.06}>
                  <div className="py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-3">
                      <div className="text-[44px] font-normal leading-none tracking-[-0.04em] mb-2 text-[#E0A92F]">
                        {phase.num}
                      </div>
                      <span className="inline-flex items-center gap-2 text-[12px] text-[#F7F1E7]/75">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E56431]" />
                        {phase.sub}
                      </span>
                    </div>
                    <div className="lg:col-span-6">
                      <h3 className="text-[22px] font-normal tracking-[-0.02em] mb-2.5">
                        {phase.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-[#F7F1E7]/80 max-w-[460px]">
                        {phase.desc}
                      </p>
                    </div>
                    <div className="lg:col-span-3">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-[#E0A92F] mb-3">
                        Key focus
                      </p>
                      <ul className="space-y-2">
                        {phase.gets.map((g) => (
                          <li key={g} className="flex items-center gap-2.5 text-[13px] text-[#F7F1E7]/90">
                            <span className="w-4 h-4 rounded-full bg-[#E56431] text-white flex items-center justify-center shrink-0">
                              <Check className="w-2.5 h-2.5" />
                            </span>
                            {g}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </div>

            <div className="pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4">
              <p className="text-[14px] text-[#F7F1E7]/80">
                Ready to review your profile with our Karelibaug, Vadodara team?
              </p>
              <ActionPill
                label="Book a free consultation"
                variant="accent"
                onClick={() => onNavigate('contact')}
              />
            </div>
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
