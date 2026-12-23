import React from 'react';
import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { useOfficeStatus } from '../utils/officeHours';
import { ActionPill } from './Motion';

interface LocationMapCardProps {
  compact?: boolean;
  sideBySideMap?: boolean;
}

export const LocationMapCard: React.FC<LocationMapCardProps> = ({
  compact = false,
  sideBySideMap = false,
}) => {
  const officeStatus = useOfficeStatus();

  const detailsBlock = (
    <div className="space-y-4">
      <div className="divide-y divide-[#1D2122]/12 border-t border-[#1D2122]/12">
        <div className="py-4 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-full bg-white border border-[#16293A]/12 flex items-center justify-center shrink-0">
            <MapPin className="w-4 h-4 text-[#16293A]" />
          </span>
          <div className="min-w-0">
            <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#565C5F] mb-1">
              Karelibaug Office · Vadodara
            </span>
            <p className="text-[14.5px] leading-[1.55] text-[#1D2122]">
              {BUSINESS.addressLine1},<br />
              {BUSINESS.addressLine2}
            </p>
          </div>
        </div>

        <div className="py-4 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-full bg-white border border-[#16293A]/12 flex items-center justify-center shrink-0">
            <Phone className="w-4 h-4 text-[#16293A]" />
          </span>
          <div className="min-w-0">
            <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#565C5F] mb-1">
              Phone &amp; WhatsApp
            </span>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
              <a
                href={BUSINESS.telHref}
                className="text-[14.5px] font-medium text-[#1D2122] hover:text-[#E56431] transition-colors"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={`https://wa.me/${BUSINESS.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[12.5px] font-medium text-[#11668B] underline decoration-[#E0A92F] underline-offset-4 hover:text-[#E56431] transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="py-4 flex items-start gap-3.5">
          <span className="w-9 h-9 rounded-full bg-white border border-[#16293A]/12 flex items-center justify-center shrink-0">
            <Clock className="w-4 h-4 text-[#16293A]" />
          </span>
          <div className="w-full min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-[10.5px] uppercase tracking-[0.12em] text-[#565C5F]">
                Office Hours (India Time)
              </span>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide ${
                  officeStatus.isOpen
                    ? 'bg-[#E0A92F] text-[#16293A]'
                    : 'bg-[#16293A]/10 text-[#1D2122]'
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
            <p className="text-[12.5px] text-[#565C5F] mb-2.5">
              {officeStatus.detail} · {officeStatus.istTimeFormatted} IST
            </p>
            {!compact && (
              <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[13px]">
                {BUSINESS.hoursTable.map((row) => {
                  const isToday = row.day === officeStatus.currentDay;
                  return (
                    <React.Fragment key={row.day}>
                      <span
                        className={isToday ? 'font-semibold text-[#1D2122]' : 'text-[#1D2122]'}
                      >
                        {row.day}
                        {isToday ? ' (Today)' : ''}
                      </span>
                      <span
                        className={
                          row.hours === 'Closed'
                            ? 'text-[#565C5F]'
                            : isToday
                              ? 'font-medium text-[#1D2122]'
                              : 'text-[#1D2122]/85'
                        }
                      >
                        {row.hours}
                      </span>
                    </React.Fragment>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <ActionPill
          label="Get directions"
          variant="ink"
          size="sm"
          href={BUSINESS.directionsUrl}
          target="_blank"
        />
        <a
          href={BUSINESS.mapsPlaceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-[#16293A]/15 text-[13px] font-medium text-[#16293A] hover:bg-[#EFE6D8] transition-colors"
        >
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5 text-[#E56431]" />
        </a>
      </div>
    </div>
  );

  const mapBlock = (
    <div
      className={`rounded-[18px] overflow-hidden border border-[#16293A]/12 bg-[#EFE6D8] ${
        sideBySideMap ? 'h-[360px] lg:h-[460px]' : 'h-[360px] lg:h-[420px]'
      }`}
    >
      <iframe
        title="Rudra Overseas Consultant Karelibaug Vadodara Google Map"
        src={BUSINESS.mapsEmbedUrl}
        className="w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );

  if (sideBySideMap) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-5 rounded-[22px] bg-[#EFE6D8] p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#565C5F] mb-2">
              OFFICE ADDRESS &amp; HOURS
            </span>
            <h2 className="text-[24px] sm:text-[28px] font-normal tracking-[-0.025em] text-[#1D2122] mb-4">
              {BUSINESS.fullName}
            </h2>
          </div>
          {detailsBlock}
        </div>
        <div className="lg:col-span-7">{mapBlock}</div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {detailsBlock}
      {mapBlock}
    </div>
  );
};
