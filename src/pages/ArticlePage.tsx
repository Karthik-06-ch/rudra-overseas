import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ARTICLES, PageRoute } from '../data/siteData';
import {
  BlurRevealHeading,
  BreadcrumbPill,
  HoverLiftCard,
  RevealItem,
} from '../components/Motion';
import { FooterAndCTA } from '../components/Layout';

interface ArticlePageProps {
  slug: string;
  onNavigate: (route: PageRoute, sectionOrSlug?: string) => void;
}

export const ArticlePage: React.FC<ArticlePageProps> = ({ slug, onNavigate }) => {
  const index = ARTICLES.findIndex((a) => a.slug === slug);
  const article = ARTICLES[index >= 0 ? index : 0];
  const nextArticle = ARTICLES[((index >= 0 ? index : 0) + 1) % ARTICLES.length];

  return (
    <div>
      <article className="max-w-[1080px] mx-auto px-5 sm:px-10 pt-10 pb-20">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-6">
            <BreadcrumbPill
              dark={false}
              items={[
                { label: 'Insights', onClick: () => onNavigate('insights') },
                { label: article.category },
              ]}
            />
          </div>

          <BlurRevealHeading
            as="h1"
            trigger="mount"
            baseDelay={0.14}
            segments={[{ text: article.title }]}
            className="text-[32px] sm:text-[52px] font-normal leading-[1.08] tracking-[-0.035em] text-[#1D2122] max-w-[820px] mx-auto mb-5"
          />

          <RevealItem trigger="mount" delay={0.32}>
            <p className="text-[16px] leading-[1.55] text-[#565C5F] max-w-[600px] mx-auto mb-6">
              {article.excerpt}
            </p>
            <div className="inline-flex items-center gap-3 text-[12.5px] text-[#565C5F]">
              <span className="w-6 h-6 rounded-full bg-[#16293A] text-[#E0A92F] flex items-center justify-center text-[10px] font-semibold">
                R
              </span>
              <span className="text-[#1D2122] font-medium">{article.author}</span>
              <span>·</span>
              <span>{article.readTime}</span>
            </div>
          </RevealItem>
        </div>

        <RevealItem trigger="mount" delay={0.38}>
          <div className="rounded-[22px] overflow-hidden aspect-[16/9] bg-[#EFE6D8] mb-14">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover object-[center_25%]"
            />
          </div>
        </RevealItem>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28 space-y-6">
              <button
                type="button"
                onClick={() => onNavigate('insights')}
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#16293A] hover:text-[#E56431] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                All insights
              </button>

              <div className="pt-5 border-t border-[#1D2122]/12">
                <p className="text-[10.5px] uppercase tracking-[0.12em] text-[#565C5F] mb-2">
                  Prepared by
                </p>
                <p className="text-[14.5px] font-medium text-[#1D2122]">{article.author}</p>
                <p className="text-[12.5px] text-[#565C5F]">{article.authorRole}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="rounded-[16px] bg-[#16293A] text-[#F7F1E7] p-6 sm:p-7">
              <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#E0A92F] mb-2">
                Key takeaway
              </span>
              <p className="text-[15.5px] leading-[1.6] text-[#F7F1E7]/90">{article.keyTakeaway}</p>
            </div>

            {article.sections.map((sec) => (
              <div key={sec.heading} className="space-y-4">
                <h2 className="text-[24px] sm:text-[26px] font-normal tracking-[-0.025em] text-[#1D2122]">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, i) => (
                  <p key={i} className="text-[15.5px] leading-[1.7] text-[#1D2122]/85">
                    {p}
                  </p>
                ))}
              </div>
            ))}

            {/* NEXT ARTICLE CARD */}
            <div className="pt-8 border-t border-[#1D2122]/12">
              <HoverLiftCard
                onClick={() => onNavigate('article', nextArticle.slug)}
                className="group bg-white rounded-[18px] p-6 border border-[#16293A]/10 flex items-center justify-between gap-4 cursor-pointer"
              >
                <div>
                  <span className="block text-[10.5px] uppercase tracking-[0.12em] text-[#E56431] mb-1.5">
                    Next guide →
                  </span>
                  <h3 className="text-[19px] sm:text-[20px] font-normal tracking-[-0.02em] text-[#1D2122]">
                    {nextArticle.title}
                  </h3>
                </div>
                <span className="w-9 h-9 rounded-full bg-[#E56431] text-white flex items-center justify-center shrink-0">
                  <ArrowRight className="w-4 h-4 -rotate-45 group-hover:rotate-0 transition-transform duration-200" />
                </span>
              </HoverLiftCard>
            </div>
          </div>
        </div>
      </article>

      <FooterAndCTA onNavigate={onNavigate} />
    </div>
  );
};
