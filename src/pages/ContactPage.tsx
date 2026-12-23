import React from 'react';
import { PageRoute } from '../data/siteData';
import {
  BlurRevealHeading,
  BreadcrumbPill,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { ConsultationForm } from '../components/ConsultationForm';
import { LocationMapCard } from '../components/LocationMapCard';

interface ContactPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-10 pb-16">
        <div className="mb-8">
          <BreadcrumbPill
            dark={false}
            items={[
              { label: 'Home', onClick: () => onNavigate('home') },
              { label: 'Contact' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 border-b border-[#1D2122]/12">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-5 space-y-5">
            <BlurRevealHeading
              as="h1"
              trigger="mount"
              baseDelay={0.14}
              segments={[
                { text: "Let's plan your study" },
                { text: 'abroad.', italic: true },
              ]}
              className="text-[40px] sm:text-[60px] font-normal leading-[1.03] tracking-[-0.038em] text-[#1D2122]"
            />
            <RevealItem trigger="mount" delay={0.3}>
              <p className="text-[15.5px] leading-[1.6] text-[#565C5F] max-w-[400px]">
                Visit Rudra Overseas Consultant in Karelibaug, Vadodara or send your details on
                WhatsApp for a free consultation covering UK, USA, Canada, and Australia.
              </p>
            </RevealItem>
          </div>

          {/* RIGHT COLUMN: Book a Free Consultation WhatsApp Form */}
          <div className="lg:col-span-7">
            <RevealItem trigger="mount" delay={0.18}>
              <ConsultationForm />
            </RevealItem>
          </div>
        </div>

        {/* ADDRESS CARD BESIDE GOOGLE MAPS IFRAME (360px mobile / 460px desktop) */}
        <div className="pt-14">
          <RevealItem>
            <LocationMapCard sideBySideMap />
          </RevealItem>
        </div>
      </section>

      {/* (02) WHAT HAPPENS NEXT */}
      <section className="px-2 sm:px-3 pb-16">
        <div className="rounded-[22px] bg-[#16293A] text-[#F7F1E7] px-5 sm:px-10 py-16 sm:py-20">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-12 border-b border-white/15">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'What happens' },
                    { text: 'next.', italic: true },
                  ]}
                  className="text-[34px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-[#F7F1E7]/80 max-w-[380px]">
                    Clear, step-by-step guidance from your first WhatsApp message or walk-in at our
                    Karelibaug office.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pt-12">
              {[
                {
                  step: '01 — COUNSELLING',
                  title: 'Profile & country discussion',
                  desc: 'We review your academics, preferred destination (UK, USA, Canada, or Australia), and budget.',
                },
                {
                  step: '02 — EXAMS & ADMISSIONS',
                  title: 'IELTS & university applications',
                  desc: 'Set your IELTS/exam timeline, finalize course shortlists, and prepare application documents.',
                },
                {
                  step: '03 — VISA ASSISTANCE',
                  title: 'Visa file & interview readiness',
                  desc: 'Organize financial and academic records carefully and prepare for your student visa step.',
                },
              ].map((item, idx) => (
                <RevealItem key={item.title} delay={idx * 0.08}>
                  <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[#E0A92F] mb-4">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E56431]" />
                    <span>{item.step}</span>
                  </div>
                  <h3 className="text-[22px] font-normal tracking-[-0.02em] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-[1.6] text-[#F7F1E7]/80">{item.desc}</p>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
