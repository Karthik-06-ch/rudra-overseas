import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { BUSINESS, PageRoute } from '../data/siteData';
import { ActionPill, BlurRevealHeading, RevealItem } from './Motion';
import { useOfficeStatus } from '../utils/officeHours';

interface NavbarProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const LogoMark: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none min-w-0">
    <img
      src={dark ? '/images/logo-white.png' : '/images/logo-color.png'}
      alt="Rudra Overseas Consultant logo"
      className={`h-[44px] w-auto object-contain shrink-0 ${
        dark ? '' : 'mix-blend-multiply'
      }`}
    />
    <span className="flex flex-col text-left leading-none min-w-0">
      <span
        className={`text-[13.5px] sm:text-[17px] font-semibold tracking-[-0.025em] whitespace-nowrap ${
          dark ? 'text-[#F7F1E7]' : 'text-[#16293A]'
        }`}
      >
        {BUSINESS.shortName}
      </span>
      <span
        className={`mt-1 text-[8.5px] sm:text-[9.5px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] whitespace-nowrap ${
          dark ? 'text-[#F7F1E7]/85' : 'text-[#E56431]'
        }`}
      >
        {BUSINESS.subtitle}
      </span>
    </span>
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({ activeRoute, onNavigate }) => {
  const navItems: { label: string; route: PageRoute; sectionId?: string; match: PageRoute[] }[] = [
    { label: 'Services', route: 'services', match: ['services'] },
    { label: 'About', route: 'about', match: ['about'] },
    { label: 'Approach', route: 'approach', match: ['approach'] },
    { label: 'Insights', route: 'insights', match: ['insights', 'article'] },
    { label: 'Contact', route: 'contact', match: ['contact'] },
  ];

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F7F1E7]/95 backdrop-blur-md border-b border-[#16293A]/[0.08]">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-8 h-[68px] flex items-center justify-between gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="cursor-pointer focus:outline-none min-w-0 shrink"
          aria-label="Rudra Overseas Consultant Home"
        >
          <LogoMark />
        </button>

        <nav className="hidden md:flex items-center md:gap-4 lg:gap-7">
          {navItems.map((item) => {
            const isActive = item.match.includes(activeRoute);
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route, item.sectionId)}
                className={`text-[13.5px] tracking-[-0.01em] cursor-pointer transition-colors duration-150 ${
                  isActive
                    ? 'text-[#16293A] font-semibold underline decoration-[#E0A92F] decoration-2 underline-offset-8'
                    : 'text-[#565C5F] hover:text-[#16293A] font-normal'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <a
            href={BUSINESS.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Get directions to Karelibaug, Vadodara office"
            aria-label="Get directions to Rudra Overseas Consultant in Google Maps"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#16293A]/15 bg-white/80 hover:bg-white flex items-center justify-center text-[#16293A] transition-colors duration-150"
          >
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
          <div className="hidden lg:block">
            <ActionPill
              label="Book a free consultation"
              variant="accent"
              size="sm"
              onClick={() => onNavigate('contact')}
            />
          </div>
          <div className="hidden sm:block lg:hidden">
            <ActionPill
              label="Free consult"
              variant="accent"
              size="sm"
              onClick={() => onNavigate('contact')}
            />
          </div>
          <div className="block sm:hidden">
            <ActionPill
              label="Consult"
              variant="accent"
              size="xs"
              onClick={() => onNavigate('contact')}
            />
          </div>
        </div>
      </div>

      {/* Mobile quick nav */}
      <div className="flex md:hidden items-center justify-between gap-2 px-3 pb-2.5">
        {navItems.map((item) => {
          const isActive = item.match.includes(activeRoute);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.route, item.sectionId)}
              className={`text-[12.5px] whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                isActive
                  ? 'text-[#16293A] font-semibold underline decoration-[#E0A92F] decoration-2 underline-offset-4'
                  : 'text-[#565C5F] hover:text-[#16293A]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </header>
  );
};

export const FloatingWhatsAppButton: React.FC = () => {
  const prefill = encodeURIComponent(
    `Hello ${BUSINESS.fullName}, I would like to book a free study abroad consultation.`
  );
  return (
    <a
      href={`https://wa.me/${BUSINESS.whatsappNumber}?text=${prefill}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Rudra Overseas Consultant"
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 inline-flex items-center gap-2 rounded-full bg-[#E56431] text-white border border-white/30 px-3 py-2.5 sm:px-3.5 sm:py-2.5 shadow-xl hover:bg-[#CF5525] transition-colors duration-200"
    >
      <span className="w-7 h-7 rounded-full bg-white text-[#E56431] flex items-center justify-center shrink-0">
        <MessageCircle className="w-4 h-4" />
      </span>
      <span className="hidden sm:inline text-[13px] font-medium tracking-[-0.01em] pr-0.5">
        WhatsApp Us
      </span>
    </a>
  );
};

interface FooterAndCTAProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const FooterAndCTA: React.FC<FooterAndCTAProps> = ({ onNavigate }) => {
  const officeStatus = useOfficeStatus();

  return (
    <section className="px-2 sm:px-3 pb-3 pt-4">
      <div className="relative rounded-[22px] overflow-hidden bg-[#16293A] text-[#F7F1E7]">
        <img
          src="/images/destinations.jpg"
          alt="Global study destinations skyline"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-[center_35%] opacity-70"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(22,41,58,0.62) 0%, rgba(22,41,58,0.45) 45%, rgba(22,41,58,0.94) 100%)',
          }}
        />

        {/* CTA Half */}
        <div className="relative z-10 max-w-[920px] mx-auto px-6 pt-20 pb-20 sm:pt-28 sm:pb-28 text-center">
          <RevealItem>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16293A]/75 backdrop-blur-md border border-white/15 text-[12px] text-[#F7F1E7] mb-7">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E0A92F]" />
              <span>Karelibaug, Vadodara · Study Abroad Guidance</span>
            </div>
          </RevealItem>

          <BlurRevealHeading
            as="h2"
            segments={[
              { text: 'Ready to plan your study' },
              { text: 'abroad?', italic: true },
            ]}
            className="text-[36px] sm:text-[58px] lg:text-[64px] font-normal leading-[1.04] tracking-[-0.035em] text-[#F7F1E7] mb-6"
          />

          <RevealItem delay={0.12}>
            <p className="max-w-[540px] mx-auto text-[15px] sm:text-[16px] leading-[1.55] text-[#F7F1E7]/85 mb-8">
              Speak with Rudra Overseas Consultant in Karelibaug, Vadodara for study abroad
              counselling, university admissions, visa assistance, and IELTS/exam guidance for UK,
              USA, Canada, and Australia.
            </p>
          </RevealItem>

          <RevealItem delay={0.18}>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ActionPill
                label="Book a free consultation"
                variant="accent"
                onClick={() => onNavigate('contact')}
              />
              <ActionPill
                label="Get directions"
                variant="glass"
                href={BUSINESS.directionsUrl}
                target="_blank"
              />
            </div>
          </RevealItem>
        </div>

        {/* Footer Half */}
        <div className="relative z-10 border-t border-white/15 bg-[#16293A]/85 backdrop-blur-md rounded-t-[20px]">
          <div className="max-w-[1360px] mx-auto px-6 sm:px-10 pt-8 pb-20 sm:pb-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[11.5px] text-[#F7F1E7]/75 pb-8 border-b border-white/10">
              <span>
                © {new Date().getFullYear()} {BUSINESS.fullName}
              </span>
              <span>
                {BUSINESS.hoursSummary} · Sunday Closed ·{' '}
                <strong className={officeStatus.isOpen ? 'text-[#E0A92F]' : 'text-[#F7F1E7]'}>
                  {officeStatus.label} ({officeStatus.istTimeFormatted} IST)
                </strong>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pt-9 pb-10">
              <div className="md:col-span-5 space-y-5">
                <LogoMark dark />
                <p className="text-[18px] sm:text-[20px] font-normal leading-[1.35] tracking-[-0.02em] text-[#F7F1E7] max-w-[360px]">
                  Overseas education consulting for Vadodara students targeting UK, USA, Canada, and
                  Australia.
                </p>
                <p className="text-[12.5px] leading-[1.6] text-[#F7F1E7]/75 max-w-[360px]">
                  {BUSINESS.addressLine1},<br />
                  {BUSINESS.addressLine2}
                </p>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#E0A92F] mb-4">
                  Explore
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-[#F7F1E7]/90">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      About
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('approach')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      Approach
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('insights')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      Insights
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-3">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#E0A92F] mb-4">
                  Services
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-[#F7F1E7]/90">
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'counselling')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      Study Abroad Counselling
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'admissions')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      University Admissions
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'visa')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      Visa Assistance
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('services', 'ielts')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      IELTS / Exam Guidance
                    </button>
                  </li>
                </ul>
              </div>

              <div className="md:col-span-2">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#E0A92F] mb-4">
                  Connect
                </p>
                <ul className="space-y-2.5 text-[13.5px] text-[#F7F1E7]/90">
                  <li>
                    <a
                      href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E56431] transition-colors"
                    >
                      WhatsApp: {BUSINESS.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={BUSINESS.telHref}
                      className="hover:text-[#E56431] transition-colors"
                    >
                      Call: {BUSINESS.phoneDisplay}
                    </a>
                  </li>
                  <li>
                    <a
                      href={BUSINESS.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E56431] transition-colors"
                    >
                      Get directions
                    </a>
                  </li>
                  <li>
                    <a
                      href={BUSINESS.mapsPlaceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#E56431] transition-colors"
                    >
                      Open in Google Maps
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => onNavigate('contact')}
                      className="hover:text-[#E56431] transition-colors cursor-pointer"
                    >
                      Book a free consultation
                    </button>
                  </li>
                </ul>
              </div>
            </div>

            <div className="overflow-x-clip pt-2 pb-2 sm:pb-4">
              <div className="text-[11.5vw] sm:text-[10.5vw] lg:text-[148px] font-normal leading-[1.02] tracking-[-0.05em] text-[#F7F1E7] select-none text-center sm:text-left whitespace-nowrap">
                Rudra Overseas
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
