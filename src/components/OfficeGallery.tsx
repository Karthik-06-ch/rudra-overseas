import React from 'react';
import { OFFICE_GALLERY } from '../data/siteData';
import { BlurRevealHeading, RevealItem } from './Motion';

interface OfficeGalleryProps {
  sectionCode?: string;
}

export const OfficeGallery: React.FC<OfficeGalleryProps> = ({
  sectionCode = 'KARELIBAUG OFFICE',
}) => {
  const layoutClasses = [
    // 0: Reception - tall primary feature on desktop left
    'sm:col-span-1 lg:col-span-6 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:h-full',
    // 1: Counselling cabin - top middle
    'sm:col-span-1 lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto lg:h-full',
    // 2: Our signboard - top right
    'sm:col-span-1 lg:col-span-3 lg:row-span-1 aspect-[4/3] lg:aspect-auto lg:h-full',
    // 3: Lounge - wide bottom right
    'sm:col-span-1 lg:col-span-6 lg:row-span-1 aspect-[4/3] lg:aspect-auto lg:h-full',
  ];

  return (
    <div className="pt-14 mt-14 border-t border-[#1D2122]/12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <RevealItem>
            <span className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#E56431] mb-2">
              {sectionCode}
            </span>
          </RevealItem>
          <BlurRevealHeading
            as="h3"
            segments={[
              { text: 'Visit our Karelibaug' },
              { text: 'office.', italic: true },
            ]}
            className="text-[30px] sm:text-[38px] font-normal leading-[1.08] tracking-[-0.03em] text-[#1D2122]"
          />
        </div>
        <RevealItem delay={0.08}>
          <p className="text-[14px] leading-[1.55] text-[#565C5F] max-w-[360px]">
            Meet our counsellors in person at Vinayak Square, Pani Tanki Rd, Karelibaug,
            Vadodara.
          </p>
        </RevealItem>
      </div>

      {/* 1 col on mobile, 2 cols on tablet, asymmetric 4-image grid on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 lg:grid-rows-2 gap-4 lg:h-[500px]">
        {OFFICE_GALLERY.map((photo, idx) => (
          <RevealItem
            key={photo.src}
            delay={idx * 0.06}
            className={layoutClasses[idx]}
          >
            <figure className="group relative w-full h-full rounded-[18px] overflow-hidden bg-[#16293A]">
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(22,41,58,0) 45%, rgba(22,41,58,0.82) 100%)',
                }}
              />
              <figcaption className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between text-[#F7F1E7]">
                <span className="text-[14px] font-medium tracking-[-0.01em]">
                  {photo.caption}
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#E0A92F]">
                  0{idx + 1}
                </span>
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </div>
    </div>
  );
};
