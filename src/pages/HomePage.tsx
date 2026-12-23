import React, { useRef } from 'react';
import {
  ArrowRight,
  BookOpenCheck,
  Compass,
  FileCheck2,
  GraduationCap,
} from 'lucide-react';
import {
  ARTICLES,
  BUSINESS,
  DESTINATION_LABELS,
  DESTINATIONS,
  EXPERIENCE_STATS,
  PageRoute,
  PROCESS_STEPS,
  SERVICES_CARDS,
} from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';
import { ConsultationForm } from '../components/ConsultationForm';
import { LocationMapCard } from '../components/LocationMapCard';
import { OfficeGallery } from '../components/OfficeGallery';
import { useOfficeStatus } from '../utils/officeHours';

interface HomePageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();
  const servicesSectionRef = useRef<HTMLElement | null>(null);
  const approachSectionRef = useRef<HTMLElement | null>(null);
  const consultationSectionRef = useRef<HTMLElement | null>(null);

  const scrollToSection = (sectionRef: React.RefObject<HTMLElement | null>) => {
    if (!sectionRef.current) return;
    const headerHeight = document.querySelector('header')?.getBoundingClientRect().height ?? 72;
    const targetTop =
      sectionRef.current.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  };

  const cardIcons = {
    counselling: <Compass className="w-4 h-4" />,
    admissions: <GraduationCap className="w-4 h-4" />,
    visa: <FileCheck2 className="w-4 h-4" />,
    ielts: <BookOpenCheck className="w-4 h-4" />,
  };

  const watermarkIcons = {
    counselling: <Compass className="w-[150px] h-[150px]" strokeWidth={1.25} />,
    admissions: <GraduationCap className="w-[150px] h-[150px]" strokeWidth={1.25} />,
    visa: <FileCheck2 className="w-[150px] h-[150px]" strokeWidth={1.25} />,
    ielts: <BookOpenCheck className="w-[150px] h-[150px]" strokeWidth={1.25} />,
  };

  const hasTrackRecord =
    EXPERIENCE_STATS.years !== null && EXPERIENCE_STATS.visas !== null;

  return (
    <div>
      {/* HERO SECTION */}
      <section className="px-2 sm:px-3 pt-2">
        <div className="hero-card relative min-h-[calc(100vh-112px)] min-h-[540px] rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7] flex flex-col justify-between">
          <div className="hero-media-wrap absolute inset-0">
            <img
              src="/images/hero.jpg"
              alt="Vadodara student walking on an international university campus"
              className="hero-media w-full h-full object-cover object-[72%_18%] lg:object-center"
            />
            <div
              className="hero-scrim absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(22,41,58,0.22) 0%, rgba(22,41,58,0.48) 45%, rgba(22,41,58,0.92) 100%)',
              }}
            />
          </div>

          <div className="hero-content relative z-10 max-w-[1360px] w-full mx-auto px-5 sm:px-10 pt-10 sm:pt-16 pb-10 sm:pb-16 lg:pb-20 mt-auto">
            <RevealItem trigger="mount" delay={0.08} y={6} blur={4}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16293A]/75 backdrop-blur-md border border-white/20 text-[12px] text-[#F7F1E7] mb-5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E0A92F]" />
                <span>Overseas Education Consultant · Karelibaug, Vadodara</span>
              </div>
            </RevealItem>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7">
                <BlurRevealHeading
                  as="h1"
                  trigger="mount"
                  baseDelay={0.14}
                  segments={[
                    { text: 'Guided study abroad for' },
                    { text: 'Vadodara', italic: true },
                    { text: 'students.' },
                  ]}
                  className="hero-headline text-[38px] sm:text-[58px] lg:text-[68px] font-normal leading-[1.02] tracking-[-0.038em] text-[#F7F1E7] mb-5"
                />

                <RevealItem trigger="mount" delay={0.34} y={10} blur={6}>
                  <p className="max-w-[500px] text-[15px] sm:text-[16px] leading-[1.55] text-[#F7F1E7]/88 mb-6">
                    Rudra Overseas Consultant supports students across Vadodara with study abroad
                    counselling, university admissions, visa assistance, and IELTS/exam guidance
                    for UK, USA, Canada, and Australia.
                  </p>

                  <div className="hero-actions flex flex-wrap items-center gap-3">
                    <ActionPill
                      label="Book a free consultation"
                      variant="accent"
                      onClick={() => scrollToSection(consultationSectionRef)}
                    />
                    <ActionPill
                      label="Explore services"
                      variant="glass"
                      onClick={() => onNavigate('services')}
                    />
                  </div>
                </RevealItem>
              </div>

              {/* Bottom-Right Frosted Status Card (with bottom/right clearance from floating WhatsApp pill) */}
              <div className="lg:col-span-5 lg:flex lg:justify-end">
                <RevealItem trigger="mount" delay={0.4} y={12} blur={6}>
                  <div className="hero-status-card w-full sm:w-[355px] rounded-[18px] bg-[#16293A]/72 backdrop-blur-xl border border-white/20 p-5 text-[#F7F1E7] shadow-2xl">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#E0A92F]">
                        Karelibaug Desk
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide ${
                          officeStatus.isOpen
                            ? 'bg-[#E0A92F] text-[#16293A]'
                            : 'bg-white/15 text-[#F7F1E7] border border-white/25'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            officeStatus.isOpen ? 'bg-[#16293A]' : 'bg-[#E56431]'
                          }`}
                        />
                        {officeStatus.label}
                      </span>
                    </div>

                    <p className="text-[18px] font-normal tracking-[-0.02em] mb-1">
                      {BUSINESS.fullName}
                    </p>
                    <p className="text-[12px] font-medium text-[#E0A92F] mb-1.5">
                      {officeStatus.detail} · {officeStatus.istTimeFormatted} IST
                    </p>
                    <p className="text-[12.5px] leading-[1.5] text-[#F7F1E7]/82 mb-4">
                      {BUSINESS.hoursSummary} · Sunday Closed. Visit us at 402 Vinayak Square,
                      Pani Tanki Rd, Karelibaug, Vadodara.
                    </p>

                    <div className="flex items-center justify-between gap-3 pt-3.5 border-t border-white/15 text-[13px] font-medium">
                      <button
                        type="button"
                        onClick={() => scrollToSection(consultationSectionRef)}
                        className="group inline-flex items-center gap-2 text-[#F7F1E7] hover:text-[#E0A92F] transition-colors cursor-pointer"
                      >
                        <span className="w-7 h-7 rounded-full bg-[#E56431] text-white flex items-center justify-center shrink-0">
                          <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
                        </span>
                        <span>Free consult</span>
                      </button>
                      <a
                        href={BUSINESS.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#F7F1E7]/85 hover:text-[#E0A92F] transition-colors whitespace-nowrap"
                      >
                        Get directions ↗
                      </a>
                    </div>
                  </div>
                </RevealItem>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DESTINATIONS STRIP */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-10 border-b border-[#1D2122]/12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <p className="text-[12px] leading-[1.45] text-[#565C5F] max-w-[230px]">
            Study abroad guidance for four major destinations
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {DESTINATIONS.map((code) => (
              <span
                key={code}
                className="text-[15px] sm:text-[17px] font-medium tracking-[-0.02em] text-[#16293A]/75 hover:text-[#E56431] transition-colors duration-200 select-none"
              >
                {DESTINATION_LABELS[code]}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* (01) WHO WE ARE + VISIT OUR KARELIBAUG OFFICE GALLERY */}
      <section id="who-we-are" className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          <div className="lg:col-span-4">
            <RevealItem>
              <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431]">
                (01) ABOUT US
              </span>
            </RevealItem>
          </div>
          <div className="lg:col-span-8">
            <RevealItem>
              <p className="text-[26px] sm:text-[36px] lg:text-[42px] font-normal leading-[1.22] tracking-[-0.03em] text-[#1D2122]">
                From Karelibaug, Vadodara, we help students navigate international education with
                clarity.{' '}
                <span className="text-[#565C5F]">
                  Whether you are choosing between UK, USA, Canada, and Australia, preparing for
                  IELTS, finalizing university admissions, or organizing student visa documents, our
                  counselling stays clear and structured at every step.
                </span>
              </p>
            </RevealItem>

            {hasTrackRecord && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-12 mt-12 border-t border-[#1D2122]/12">
                <RevealItem y={14}>
                  <div className="text-[40px] sm:text-[46px] font-normal tracking-[-0.035em] text-[#1D2122] mb-2">
                    {EXPERIENCE_STATS.years} years
                  </div>
                  <p className="text-[13px] leading-[1.5] text-[#565C5F]">
                    Advising students from Vadodara
                  </p>
                </RevealItem>
                <RevealItem delay={0.08} y={14}>
                  <div className="text-[40px] sm:text-[46px] font-normal tracking-[-0.035em] text-[#1D2122] mb-2">
                    {EXPERIENCE_STATS.visas} visas
                  </div>
                  <p className="text-[13px] leading-[1.5] text-[#565C5F]">
                    Student visa files guided
                  </p>
                </RevealItem>
              </div>
            )}
          </div>
        </div>

        <OfficeGallery sectionCode="VISIT OUR OFFICE" />
      </section>

      {/* (02) SERVICES — 4 HoverLiftCards */}
      <section ref={servicesSectionRef} className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-6 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-4">
                (02) SERVICES
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Four pillars of study' },
                { text: 'abroad', italic: true },
                { text: 'support.' },
              ]}
              className="text-[34px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#1D2122]"
            />
          </div>
          <div className="lg:col-span-5 lg:pl-8">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.6] text-[#565C5F] max-w-[400px]">
                Dedicated support for Vadodara students from initial course counselling and IELTS
                preparation to university admissions and visa filing.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {SERVICES_CARDS.map((card, idx) => {
            const themeClass = {
              sand: 'bg-[#EFE6D8] text-[#1D2122] border border-[#8A5A3B]/20',
              ink: 'bg-[#16293A] text-[#F7F1E7]',
              info: 'bg-[#11668B] text-[#F7F1E7]',
              wood: 'bg-[#8A5A3B] text-[#F7F1E7]',
            }[card.theme];
            const iconBg = {
              sand: 'bg-white text-[#16293A]',
              ink: 'bg-white/15 text-[#F7F1E7]',
              info: 'bg-white/15 text-[#F7F1E7]',
              wood: 'bg-white/15 text-[#F7F1E7]',
            }[card.theme];
            const numClass = {
              sand: 'text-[#8A5A3B]',
              ink: 'text-[#E0A92F]',
              info: 'text-[#E0A92F]',
              wood: 'text-[#F7F1E7]',
            }[card.theme];
            const tagStyle = {
              sand: 'border border-[#8A5A3B]/25 text-[#1D2122] bg-white/60',
              ink: 'border border-[#E0A92F]/40 text-[#F7F1E7] bg-white/10',
              info: 'border border-white/25 text-[#F7F1E7] bg-white/10',
              wood: 'border border-white/25 text-[#F7F1E7] bg-white/10',
            }[card.theme];

            return (
              <RevealItem key={card.id} delay={idx * 0.08} y={16} className="lg:h-full">
                <HoverLiftCard
                  onClick={() => onNavigate('services', card.id)}
                  className={`${themeClass} relative overflow-hidden rounded-[20px] p-6 lg:p-7 h-auto lg:h-full lg:min-h-[340px] flex flex-col cursor-pointer`}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none select-none absolute -top-6 -right-6 z-0 opacity-[0.07]"
                  >
                    {watermarkIcons[card.id as keyof typeof watermarkIcons]}
                  </span>

                  <div className="relative z-10 flex items-start justify-between">
                    <span
                      className={`w-9 h-9 rounded-full flex items-center justify-center ${iconBg}`}
                    >
                      {cardIcons[card.id as keyof typeof cardIcons]}
                    </span>
                    <span className={`text-[12px] font-semibold ${numClass}`}>
                      {card.number}
                    </span>
                  </div>

                  <div className="relative z-10 mt-9 flex-1 flex flex-col">
                    <h3 className="text-[22px] sm:text-[24px] font-normal leading-[1.2] tracking-[-0.025em] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] opacity-90">
                      {card.description}
                    </p>
                    <div className="mt-auto pt-6 flex flex-wrap gap-2">
                      {card.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`px-3 py-1 rounded-full text-[11.5px] ${tagStyle}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </HoverLiftCard>
              </RevealItem>
            );
          })}
        </div>
      </section>

      {/* (03) STUDY DESTINATIONS — Dark Ink Scenic Rounded Section */}
      <section className="px-2 sm:px-3 pb-5">
        <div className="relative rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7]">
          <img
            src="/images/destinations.jpg"
            alt="Global study landmarks representing UK, USA, Canada, and Australia"
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover object-[75%_35%] lg:object-center opacity-80"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(22,41,58,0.58) 0%, rgba(22,41,58,0.88) 100%)',
            }}
          />

          <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E0A92F] mb-4">
                (03) STUDY DESTINATIONS
              </span>
            </RevealItem>

            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Focused guidance for' },
                { text: 'UK, USA, Canada & Australia.', italic: true },
              ]}
              className="max-w-[700px] text-[32px] sm:text-[48px] font-normal leading-[1.08] tracking-[-0.035em] text-[#F7F1E7] mb-14"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-5">
                <p className="text-[13.5px] leading-[1.55] text-[#F7F1E7]/85 max-w-[380px]">
                  Every destination has its own intake schedule, language test benchmarks, and visa
                  documentation rules. We help Vadodara families compare options clearly before
                  applying.
                </p>
              </div>
              <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
                {DESTINATIONS.map((country, idx) => (
                  <RevealItem
                    key={country}
                    delay={idx * 0.08}
                    y={14}
                    className="rounded-[16px] bg-[#16293A]/70 backdrop-blur-md border border-white/20 p-4 flex flex-col justify-between min-h-[110px]"
                  >
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#E0A92F]">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="text-[20px] sm:text-[22px] font-normal tracking-[-0.02em] text-[#F7F1E7]">
                        {country}
                      </div>
                      <p className="text-[11.5px] text-[#F7F1E7]/80 mt-1">Admissions &amp; Visa</p>
                    </div>
                  </RevealItem>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* (04) OUR PROCESS — Stepped Staircase Dark Ink Card (extra bottom/right clearance for floating WhatsApp button) */}
      <section ref={approachSectionRef} className="px-2 sm:px-3 pb-16">
        <div className="rounded-[22px] bg-[#16293A] text-[#F7F1E7] px-5 sm:px-10 pt-16 sm:pt-20 pb-24 sm:pb-28 max-w-full">
          <div className="max-w-[1320px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-14 border-b border-white/15">
              <div className="lg:col-span-7">
                <RevealItem>
                  <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E0A92F] mb-3">
                    (04) OUR PROCESS
                  </span>
                </RevealItem>
                <BlurRevealHeading
                  as="h2"
                  segments={[
                    { text: 'Step by step, from Vadodara to' },
                    { text: 'campus.', italic: true },
                  ]}
                  className="text-[34px] sm:text-[52px] font-normal leading-[1.06] tracking-[-0.035em]"
                />
              </div>
              <div className="lg:col-span-5 lg:pl-8">
                <RevealItem delay={0.1}>
                  <p className="text-[14px] leading-[1.55] text-[#F7F1E7]/80 max-w-[380px]">
                    A structured four-stage roadmap covering study abroad counselling, IELTS/exam
                    readiness, university admissions, and visa assistance.
                  </p>
                </RevealItem>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7 pt-12 items-start">
              {PROCESS_STEPS.map((col, idx) => (
                <RevealItem key={col.title} delay={idx * 0.09} className={col.offsetClass}>
                  <div className="border-t border-white/15 pt-5">
                    <div className="rounded-[14px] overflow-hidden aspect-[4/3] bg-black/20 border border-white/15 mb-5">
                      <img
                        src={col.image}
                        alt={col.imageAlt}
                        loading="lazy"
                        className="w-full h-full object-cover object-[center_20%]"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.1em] text-[#E0A92F] mb-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#E56431]" />
                      <span>{col.step}</span>
                    </div>
                    <h3 className="text-[21px] font-normal tracking-[-0.02em] mb-2 text-[#F7F1E7]">
                      {col.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.55] text-[#F7F1E7]/80">{col.desc}</p>
                  </div>
                </RevealItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* (05) HOW WE GUIDE */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-14 sm:py-20 border-b border-[#1D2122]/12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <RevealItem>
                <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                  (05) HOW WE GUIDE
                </span>
                <h2 className="text-[34px] sm:text-[46px] font-normal tracking-[-0.035em] text-[#1D2122]">
                  Built for clarity
                </h2>
              </RevealItem>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <RevealItem>
              <p className="text-[24px] sm:text-[34px] font-normal leading-[1.22] tracking-[-0.03em] text-[#1D2122]">
                Studying abroad involves academic, financial, and visa decisions.{' '}
                <span className="text-[#565C5F]">
                  We keep every step organized so Vadodara students and parents always know what is
                  next.
                </span>
              </p>
            </RevealItem>

            {[
              {
                num: '01',
                tag: 'Honest profile fit',
                title: 'Course and country shortlists matched to your academic goals and budget.',
              },
              {
                num: '02',
                tag: 'Aligned exam & admission timelines',
                title: 'IELTS/exam guidance coordinated with application and offer deadlines.',
              },
              {
                num: '03',
                tag: 'Accessible in Karelibaug, Vadodara',
                title: `Open ${BUSINESS.hoursSummary} (${officeStatus.label} · ${officeStatus.istTimeFormatted} IST).`,
              },
            ].map((item, idx) => (
              <RevealItem
                key={item.num}
                delay={idx * 0.08}
                className="pt-8 border-t border-[#1D2122]/12"
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#8A5A3B]/40 bg-[#EFE6D8] text-[11px] font-semibold text-[#16293A] mb-4">
                  {item.num}
                </span>
                <span className="block text-[12px] font-medium text-[#11668B] mb-2">
                  {item.tag}
                </span>
                <h3 className="text-[19px] sm:text-[20px] font-normal tracking-[-0.02em] text-[#1D2122]">
                  {item.title}
                </h3>
              </RevealItem>
            ))}
          </div>
        </div>
      </section>

      {/* (06) BOOK A FREE CONSULTATION & LOCATION MAP */}
      <section
        ref={consultationSectionRef}
        id="book-consultation"
        className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24 border-b border-[#1D2122]/12"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7">
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                (06) BOOK A FREE CONSULTATION
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Start your study abroad' },
                { text: 'plan', italic: true },
                { text: 'in Vadodara.' },
              ]}
              className="text-[34px] sm:text-[48px] font-normal leading-[1.06] tracking-[-0.035em] text-[#1D2122]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem delay={0.1}>
              <p className="text-[14.5px] leading-[1.55] text-[#565C5F] max-w-[400px]">
                Fill in your preferred country and service to open WhatsApp with your details
                pre-filled, or visit our Karelibaug office directly.
              </p>
            </RevealItem>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 rounded-[22px] bg-[#EFE6D8] p-6 sm:p-8 border border-[#8A5A3B]/15">
            <h3 className="text-[22px] font-normal tracking-[-0.02em] text-[#1D2122] mb-3">
              Visit Rudra Overseas Consultant
            </h3>
            <LocationMapCard compact />
          </div>
          <div className="lg:col-span-7">
            <ConsultationForm />
          </div>
        </div>
      </section>

      {/* (07) INSIGHTS */}
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <RevealItem>
              <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-3">
                (07) INSIGHTS
              </span>
            </RevealItem>
            <BlurRevealHeading
              as="h2"
              segments={[
                { text: 'Guides from the' },
                { text: 'desk.', italic: true },
              ]}
              className="text-[34px] sm:text-[50px] font-normal leading-[1.06] tracking-[-0.035em] text-[#1D2122]"
            />
          </div>
          <ActionPill
            label="All insights"
            variant="light"
            size="sm"
            onClick={() => onNavigate('insights')}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ARTICLES.map((article, idx) => (
            <RevealItem key={article.slug} delay={idx * 0.08} y={16}>
              <HoverLiftCard
                onClick={() => onNavigate('article', article.slug)}
                className="group bg-white rounded-[18px] p-4 border border-[#16293A]/10 cursor-pointer flex flex-col h-full"
              >
                <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden mb-5 bg-[#EFE6D8]">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-[center_25%]"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#16293A]/85 backdrop-blur-md text-[11px] font-medium text-[#F7F1E7]">
                    {article.category}
                  </span>
                </div>
                <div className="px-1 pb-2 flex-1 flex flex-col">
                  <div className="text-[11.5px] text-[#565C5F] mb-2">{article.readTime}</div>
                  <h3 className="text-[19px] font-normal leading-[1.28] tracking-[-0.02em] text-[#1D2122] mb-2.5">
                    {article.title}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-[#565C5F] line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </HoverLiftCard>
            </RevealItem>
          ))}
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
