import React from 'react';
import {
  BUSINESS,
  DESTINATION_LABELS,
  DESTINATIONS,
  EXPERIENCE_STATS,
  PageRoute,
} from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { LocationMapCard } from '../components/LocationMapCard';
import { OfficeGallery } from '../components/OfficeGallery';

interface AboutPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  const hasTrackRecord =
    EXPERIENCE_STATS.years !== null && EXPERIENCE_STATS.visas !== null;

  return (
    <div>
      {/* HERO */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="relative min-h-[500px] rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7] flex flex-col justify-between">
          <img
            src="/images/office-reception.jpg"
            alt="Rudra Overseas Consultant reception in Karelibaug, Vadodara"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,41,58,0.45) 0%, rgba(22,41,58,0.68) 55%, rgba(22,41,58,0.94) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-8 pb-12 flex-1 flex flex-col justify-between">
            <div>
              <BreadcrumbPill
                items={[
                  { label: 'Home', onClick: () => onNavigate('home') },
                  { label: 'About' },
                ]}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pt-16">
              <div className="lg:col-span-8">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Overseas education counsel in' },
                    { text: 'Vadodara.', italic: true },
                  ]}
                  className="text-[38px] sm:text-[62px] font-normal leading-[1.03] tracking-[-0.038em] text-[#F7F1E7]"
                />
              </div>
              <div className="lg:col-span-4">
                <RevealItem trigger="mount" delay={0.32}>
                  <p className="text-[14.5px] leading-[1.6] text-[#F7F1E7]/85">
                    Serving students and families from Karelibaug, Vadodara for UK, USA, Canada,
                    and Australia admissions, visas, and IELTS/exam guidance.
                  </p>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (01) ABOUT RUDRA OVERSEAS CONSULTANT + OFFICE GALLERY */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431]">
                (01) ABOUT US
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[26px] sm:text-[38px] font-normal leading-[1.2] tracking-[-0.03em] text-[#1D2122]">
                {BUSINESS.fullName} helps Vadodara students take confident steps toward global
                degrees.{' '}
                <span className="text-[#565C5F]">
                  From study abroad counselling and IELTS/exam preparation to university admissions
                  and visa assistance, we provide structured guidance tailored to each student’s
                  background.
                </span>
              </p>
            </RevealItem>

            {hasTrackRecord && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-12 mt-12 border-t border-[#1D2122]/12">
                <RevealItem>
                  <div className="text-[42px] font-normal tracking-[-0.035em] mb-1.5">
                    {EXPERIENCE_STATS.years} years
                  </div>
                  <p className="text-[13px] text-[#565C5F]">Experience guiding students</p>
                </RevealItem>
                <RevealItem delay={0.08}>
                  <div className="text-[42px] font-normal tracking-[-0.035em] mb-1.5">
                    {EXPERIENCE_STATS.visas} visas
                  </div>
                  <p className="text-[13px] text-[#565C5F]">Student visas assisted</p>
                </RevealItem>
              </div>
            )}
          </div>
        </div>

        <OfficeGallery sectionCode="(02) OUR KARELIBAUG OFFICE" />
      </section>

      {/* (03) DESTINATIONS */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-14 border-t border-[#1D2122]/12">
        <div className="mb-10">
          <RevealItem>
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
              (03) DESTINATIONS WE SUPPORT
            </span>
          </RevealItem>
          <BlurRevealHeading
            as="h2"
            segments={[
              { text: 'Four study destinations,' },
              { text: 'clear guidance.', italic: true },
            ]}
            className="text-[34px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {DESTINATIONS.map((code, idx) => (
            <RevealItem key={code} delay={idx * 0.07}>
              <div className="bg-white rounded-[18px] p-6 border border-[#16293A]/10 h-full flex flex-col justify-between min-h-[170px]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E0A92F]">
                  0{idx + 1}
                </span>
                <div>
                  <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#1D2122] mb-1.5">
                    {DESTINATION_LABELS[code]}
                  </h3>
                  <p className="text-[13px] text-[#565C5F]">
                    Counselling, university admissions, visa assistance &amp; IELTS/exam guidance.
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}
        </div>
      </section>

      {/* (04) VADODARA OFFICE & MAP */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-2">
              (04) FIND US IN VADODARA
            </span>
            <h2 className="text-[28px] sm:text-[38px] font-normal tracking-[-0.03em] leading-[1.12] text-[#1D2122]">
              Karelibaug Office, Vadodara
            </h2>
          </div>
          <ActionPill
            label="Book a free consultation"
            variant="accent"
            onClick={() => onNavigate('contact')}
          />
        </div>
        <LocationMapCard sideBySideMap />
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
