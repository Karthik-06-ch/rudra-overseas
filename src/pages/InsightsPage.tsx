import React from 'react';
import { ARTICLES, PageRoute } from '../data/siteData';
import {
  ActionPill,
  BlurRevealHeading,
  BreadcrumbPill,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface InsightsPageProps {
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const InsightsPage: React.FC<InsightsPageProps> = ({ onNavigate }) => {
  const featured = ARTICLES[0];

  return (
    <div>
      <section className="max-w-[1360px] mx-auto px-5 sm:px-10 pt-10 pb-16">
        <div className="mb-8">
          <BreadcrumbPill
            dark={false}
            items={[
              { label: 'Home', onClick: () => onNavigate('home') },
              { label: 'Insights' },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <BlurRevealHeading
              as="h1"
              trigger="mount"
              baseDelay={0.12}
              segments={[
                { text: 'Guides from the' },
                { text: 'desk.', italic: true },
              ]}
              className="text-[42px] sm:text-[66px] font-normal leading-[1.02] tracking-[-0.038em] text-[#1D2122]"
            />
          </div>
          <div className="lg:col-span-5">
            <RevealItem trigger="mount" delay={0.28}>
              <p className="text-[15px] leading-[1.55] text-[#565C5F] max-w-[390px]">
                Practical notes for Vadodara students planning study abroad applications, IELTS
                preparation, and student visa files across UK, USA, Canada, and Australia.
              </p>
            </RevealItem>
          </div>
        </div>

        {/* FEATURED ARTICLE SPLIT CARD */}
        <RevealItem trigger="mount" delay={0.32}>
          <div className="bg-white rounded-[22px] p-4 sm:p-6 border border-[#16293A]/10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
            <div className="lg:col-span-7 relative rounded-[16px] overflow-hidden aspect-[16/11] bg-[#EFE6D8]">
              <img
                src={featured.image}
                alt={featured.title}
                className="w-full h-full object-cover object-[center_25%]"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#16293A]/85 backdrop-blur-md text-[11.5px] font-medium text-[#F7F1E7]">
                {featured.category}
              </span>
            </div>

            <div className="lg:col-span-5 px-2 sm:px-4 py-2 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-5">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E0A92F] text-[#16293A] text-[10.5px] font-semibold uppercase tracking-wider">
                    GUIDE
                  </span>
                  <span className="text-[12.5px] text-[#565C5F]">{featured.readTime}</span>
                </div>
                <h2 className="text-[26px] sm:text-[34px] font-normal leading-[1.15] tracking-[-0.03em] text-[#1D2122] mb-4">
                  {featured.title}
                </h2>
                <p className="text-[14.5px] leading-[1.6] text-[#565C5F] mb-8">
                  {featured.excerpt}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <ActionPill
                  label="Read guide"
                  variant="accent"
                  onClick={() => onNavigate('article', featured.slug)}
                />
              </div>
            </div>
          </div>
        </RevealItem>

        {/* MORE FROM THE DESK */}
        <div className="pt-4">
          <RevealItem>
            <h2 className="text-[26px] font-normal tracking-[-0.025em] mb-8 text-[#1D2122]">
              More study abroad guides
            </h2>
          </RevealItem>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ARTICLES.map((article, idx) => (
              <RevealItem key={article.slug} delay={idx * 0.08} y={16}>
                <HoverLiftCard
                  onClick={() => onNavigate('article', article.slug)}
                  className="bg-white rounded-[18px] p-4 border border-[#16293A]/10 cursor-pointer flex flex-col h-full"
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
        </div>
      </section>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
