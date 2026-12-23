import React, { useState } from 'react';
import { ArrowRight, Check, Minus, Plus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  DESTINATIONS,
  ENGAGEMENT_MODELS,
  FAQS,
  PRACTICES_DETAIL,
  PageRoute,
} from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  EASE_OUT,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface ServicesPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
  initialSection?: string;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const [openPracticeRows, setOpenPracticeRows] = useState<Record<string, boolean>>({});
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const togglePracticeRow = (key: string) => {
    setOpenPracticeRows((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const scrollToPractice = (id: string) => {
    const el = document.getElementById(`practice-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[560px] rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7] flex flex-col justify-between">
          <img
            src="/images/hero.jpg"
            alt="Study abroad guidance at Rudra Overseas Consultant"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,41,58,0.32) 0%, rgba(22,41,58,0.58) 55%, rgba(22,41,58,0.92) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'Services' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end pt-20">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Guidance built for' },
                    { text: 'every stage', italic: true },
                    { text: 'abroad.' },
                  ]}
                  className="text-[38px] sm:text-[62px] font-normal leading-[1.03] tracking-[-0.038em] text-[#F7F1E7]"
                />
              </div>

              <div className="lg:col-span-5">
                <RevealItem trigger="mount" delay={0.32} y={10}>
                  <p className="text-[14.5px] leading-[1.55] text-[#F7F1E7]/88 mb-5 max-w-[420px]">
                    Four focused services for Vadodara students targeting {DESTINATIONS.join(', ')}:
                    counselling, admissions, visa assistance, and IELTS/exam guidance.
                  </p>
                  <div className="space-y-2">
                    {[
                      { num: '01', label: 'Study Abroad Counselling', id: 'counselling' },
                      { num: '02', label: 'University Admissions', id: 'admissions' },
                      { num: '03', label: 'Visa Assistance', id: 'visa' },
                      { num: '04', label: 'IELTS / Exam Guidance', id: 'ielts' },
                    ].map((pill) => (
                      <button
                        key={pill.id}
                        type="button"
                        onClick={() => scrollToPractice(pill.id)}
                        className="group w-full flex items-center justify-between px-4 py-2.5 rounded-full bg-[#16293A]/70 backdrop-blur-md border border-white/20 hover:bg-[#E56431] hover:border-[#E56431] transition-colors text-[13px] text-[#F7F1E7] cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <span className="text-[11px] text-[#E0A92F] group-hover:text-white font-semibold">
                            {pill.num}
                          </span>
                          <span>{pill.label}</span>
                        </span>
                        <span className="w-6 h-6 rounded-full bg-white text-[#16293A] flex items-center justify-center">
                          <ArrowRight className="w-3 h-3 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                        </span>
                      </button>
                    ))}
                  </div>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (01) OVERVIEW */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431]">
                (01) OVERVIEW
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[26px] sm:text-[38px] font-normal leading-[1.2] tracking-[-0.03em] text-[#1D2122]">
                One dedicated office in Karelibaug, Vadodara supporting students across four
                destinations.{' '}
                <span className="text-[#565C5F]">
                  From initial counselling and IELTS preparation to university admissions and visa
                  assistance, every step is explained clearly.
                </span>
              </p>
            </RevealItem>
          </div>
        </div>
      </section>

      {/* PRACTICES 01-04 */}
      {PRACTICES_DETAIL.map((practice) => {
        const isDark = practice.dark;
        const textBlock = (
          <div className="flex flex-col justify-between">
            <div>
              <RevealItem>
                <span
                  className={`block text-[11px] font-medium uppercase tracking-[0.12em] mb-3 ${
                    isDark ? 'text-[#E0A92F]' : 'text-[#E56431]'
                  }`}
                >
                  {practice.sectionCode}
                </span>
              </RevealItem>
              <BlurRevealHeading
                as="h2"
                segments={[
                  { text: practice.titlePrefix },
                  { text: practice.titleItalic, italic: true },
                ]}
                className="text-[34px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em] mb-4"
              />
              <RevealItem delay={0.08}>
                <p
                  className={`text-[15px] leading-[1.6] max-w-[460px] mb-10 ${
                    isDark ? 'text-[#F7F1E7]/80' : 'text-[#565C5F]'
                  }`}
                >
                  {practice.description}
                </p>
              </RevealItem>

              <div
                className={`divide-y border-y ${
                  isDark ? 'divide-white/15 border-white/15' : 'divide-[#1D2122]/12 border-[#1D2122]/12'
                }`}
              >
                {practice.items.map((item, rIdx) => {
                  const rowKey = `${practice.id}-${item.num}`;
                  const isOpen = !!openPracticeRows[rowKey];
                  return (
                    <RevealItem key={rowKey} delay={rIdx * 0.06}>
                      <button
                        type="button"
                        onClick={() => togglePracticeRow(rowKey)}
                        className="w-full py-4 flex items-center justify-between gap-4 text-left cursor-pointer group"
                      >
                        <div className="flex items-center gap-4 sm:gap-5">
                          <span
                            className={`text-[11.5px] font-semibold shrink-0 ${
                              isDark ? 'text-[#E0A92F]' : 'text-[#8A5A3B]'
                            }`}
                          >
                            {item.num}
                          </span>
                          <span className="text-[15px] font-normal tracking-[-0.01em] group-hover:opacity-75 transition-opacity">
                            {item.title}
                          </span>
                        </div>
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isDark
                              ? 'bg-white/12 text-[#F7F1E7] group-hover:bg-[#E56431] group-hover:text-white'
                              : 'bg-[#16293A]/8 text-[#16293A] group-hover:bg-[#E56431] group-hover:text-white'
                          }`}
                        >
                          {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.24, ease: EASE_OUT }}
                            className="overflow-hidden"
                          >
                            <p
                              className={`pb-4 pl-8 sm:pl-9 text-[13.5px] leading-[1.6] ${
                                isDark ? 'text-[#F7F1E7]/78' : 'text-[#565C5F]'
                              }`}
                            >
                              {item.detail}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </RevealItem>
                  );
                })}
              </div>
            </div>

            <RevealItem delay={0.18} className="pt-8">
              <p
                className={`text-[10.5px] uppercase tracking-[0.12em] mb-3 ${
                  isDark ? 'text-[#E0A92F]' : 'text-[#565C5F]'
                }`}
              >
                Included focus
              </p>
              <div className="flex flex-wrap gap-2 mb-7">
                {practice.outcomes.map((o) => (
                  <span
                    key={o}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[12px] ${
                      isDark
                        ? 'bg-white/10 text-[#F7F1E7] border border-white/15'
                        : 'bg-white text-[#1D2122] border border-[#16293A]/12'
                    }`}
                  >
                    <Check className="w-3 h-3 text-[#E56431]" />
                    {o}
                  </span>
                ))}
              </div>
              <ActionPill
                label="Book a free consultation"
                variant={isDark ? 'accent' : 'ink'}
                onClick={() => onNavigate('contact')}
              />
            </RevealItem>
          </div>
        );

        const photoBlock = (
          <RevealItem delay={0.1} className="relative">
            <div className="relative rounded-[20px] overflow-hidden aspect-[4/4.2] bg-[#16293A]">
              <img
                src={practice.image}
                alt={practice.imageAlt}
                loading="lazy"
                className="w-full h-full object-cover object-[center_20%]"
              />
            </div>
          </RevealItem>
        );

        if (isDark) {
          return (
            <section
              key={practice.id}
              id={`practice-${practice.id}`}
              className="px-2 sm:px-3 py-6"
            >
              <div className="rounded-[22px] bg-[#16293A] text-[#F7F1E7] px-5 sm:px-10 py-14 sm:py-20">
                <div className="max-w-[1320px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                  <div className="lg:col-span-6">{photoBlock}</div>
                  <div className="lg:col-span-6">{textBlock}</div>
                </div>
              </div>
            </section>
          );
        }

        return (
          <section
            key={practice.id}
            id={`practice-${practice.id}`}
            className="max-w-[1360px] mx-auto px-5 sm:px-10 py-14 sm:py-20"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-6">{textBlock}</div>
              <div className="lg:col-span-6">{photoBlock}</div>
            </div>
          </section>
        );
      })}

      {/* (06) WAYS WE HELP */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-20 border-t border-[#1D2122]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                (06) WAYS WE HELP
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Support tailored to' },
                { text: 'your timeline.', italic: true },
              ]}
              className="text-[34px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#565C5F] max-w-[380px]">
                Begin with a free counselling session at our Karelibaug desk or send your questions
                via WhatsApp.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ENGAGEMENT_MODELS.map((model, idx) => (
            <RevealItem key={model.title} delay={idx * 0.08} y={16}>
              <div
                className={`rounded-[20px] p-7 sm:p-8 flex flex-col justify-between h-full ${
                  model.featured
                    ? 'bg-[#16293A] text-[#F7F1E7]'
                    : 'bg-white text-[#1D2122] border border-[#16293A]/10'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
                    <span
                      className={`px-3 py-1 rounded-full text-[11.5px] font-medium ${
                        model.featured
                          ? 'bg-white/12 text-[#F7F1E7]'
                          : 'bg-[#EFE6D8] text-[#16293A]'
                      }`}
                    >
                      {model.badge}
                    </span>
                    {model.pill && (
                      <span className="px-3 py-1 rounded-full bg-[#E0A92F] text-[#16293A] text-[10.5px] font-semibold tracking-wider">
                        {model.pill}
                      </span>
                    )}
                  </div>

                  <h3 className="text-[22px] sm:text-[24px] font-normal tracking-[-0.025em] mb-3">
                    {model.title}
                  </h3>
                  <p
                    className={`text-[13.5px] leading-[1.55] mb-6 pb-6 border-b ${
                      model.featured
                        ? 'text-[#F7F1E7]/80 border-white/15'
                        : 'text-[#565C5F] border-[#1D2122]/12'
                    }`}
                  >
                    {model.description}
                  </p>

                  <ul className="space-y-3 mb-9">
                    {model.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-[13.5px]">
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                            model.featured
                              ? 'bg-[#E56431] text-white'
                              : 'bg-[#EFE6D8] text-[#16293A]'
                          }`}
                        >
                          <Check className="w-2.5 h-2.5" />
                        </span>
                        <span className={model.featured ? 'text-[#F7F1E7]/90' : 'text-[#1D2122]/90'}>
                          {feat}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <ActionPill
                    label={model.cta}
                    variant={model.featured ? 'accent' : 'ink'}
                    onClick={() => onNavigate('contact')}
                    className="w-full justify-between"
                  />
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (07) FAQ */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-20 border-t border-[#1D2122]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                (07) FAQ
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Questions,' },
                { text: 'answered.', italic: true },
              ]}
              className="text-[34px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em] mb-4"
            />
            <RevealItem delay={0.1}>
              <p className="text-[14px] leading-[1.6] text-[#565C5F] max-w-[340px] mb-6">
                Have questions about studying in the UK, USA, Canada, or Australia from Vadodara?
                Reach out to our Karelibaug desk.
              </p>
              <ActionPill
                label="Ask our Vadodara desk"
                variant="light"
                size="sm"
                onClick={() => onNavigate('contact')}
              />
            </RevealItem>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#1D2122]/12 border-t border-[#1D2122]/12">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <RevealItem key={item.q} delay={idx * 0.05}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <span className="text-[16px] sm:text-[16.5px] font-normal tracking-[-0.015em] text-[#1D2122] group-hover:text-[#16293A] transition-colors">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? 'bg-[#E56431] text-white' : 'bg-[#16293A]/8 text-[#16293A]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EASE_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 text-[14px] leading-[1.65] text-[#565C5F] max-w-[600px]">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </RevealItem>
              );
            })}
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
