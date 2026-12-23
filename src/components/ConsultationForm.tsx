import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { BUSINESS, DESTINATION_LABELS, DESTINATIONS } from '../data/siteData';
import { ActionPill } from './Motion';

const SERVICE_OPTIONS = [
  'Study Abroad Counselling',
  'University Admissions',
  'Visa Assistance',
  'IELTS / Exam Guidance',
] as const;

const COUNTRY_OPTIONS = [
  ...DESTINATIONS.map((code) => DESTINATION_LABELS[code]),
  'Undecided / Need Counselling',
];

interface ConsultationFormProps {
  heading?: string;
  subheading?: string;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  heading = 'Book a free consultation',
  subheading = 'Share your study abroad details below. Submitting opens WhatsApp with your message pre-filled.',
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsappUrl, setLastWhatsappUrl] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    destination: COUNTRY_OPTIONS[0],
    service: SERVICE_OPTIONS[0] as string,
    notes: '',
  });

  const buildWhatsAppUrl = (data: typeof formData) => {
    const lines = [
      `Hello ${BUSINESS.fullName}, I would like to book a free consultation.`,
      '',
      `*Name:* ${data.name.trim()}`,
      `*Phone / WhatsApp:* ${data.phone.trim()}`,
      `*Preferred Country:* ${data.destination}`,
      `*Service Needed:* ${data.service}`,
      `*Notes:* ${data.notes.trim() || 'Not specified'}`,
    ];
    return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappUrl = buildWhatsAppUrl(formData);
    setLastWhatsappUrl(whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-[#16293A]/10 shadow-sm text-center">
        <div className="w-12 h-12 rounded-full bg-[#E56431] text-white flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <h3 className="text-[26px] sm:text-[28px] font-normal tracking-[-0.025em] mb-3 text-[#1D2122]">
          Ready to send on WhatsApp
        </h3>
        <p className="text-[14.5px] leading-[1.6] text-[#565C5F] max-w-[440px] mx-auto mb-7">
          Thank you{formData.name ? `, ${formData.name}` : ''}. Your{' '}
          <span className="text-[#1D2122] font-medium">{formData.service}</span> request for{' '}
          <span className="text-[#1D2122] font-medium">{formData.destination}</span> is pre-filled
          for WhatsApp ({BUSINESS.phoneDisplay}). If WhatsApp did not open automatically, use the
          button below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <ActionPill
            label="Open WhatsApp message"
            variant="accent"
            size="sm"
            href={lastWhatsappUrl}
            target="_blank"
          />
          <ActionPill
            label="Edit or send another"
            variant="light"
            size="sm"
            onClick={() => setSubmitted(false)}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-[#16293A]/10 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <h3 className="text-[24px] sm:text-[26px] font-normal tracking-[-0.025em] text-[#1D2122] mb-1.5">
            {heading}
          </h3>
          <p className="text-[13.5px] leading-[1.55] text-[#565C5F]">{subheading}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          <div>
            <label
              htmlFor="consult-name"
              className="block text-[12px] font-medium text-[#1D2122] mb-1.5"
            >
              Full name
            </label>
            <input
              id="consult-name"
              required
              name="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your full name"
              className="w-full rounded-[12px] bg-[#F7F1E7] border border-[#16293A]/15 px-4 py-3 text-[14px] text-[#1D2122] placeholder:text-[#565C5F]/75 focus:outline-none focus:border-[#E56431] focus:ring-2 focus:ring-[#E56431]/20"
            />
          </div>
          <div>
            <label
              htmlFor="consult-phone"
              className="block text-[12px] font-medium text-[#1D2122] mb-1.5"
            >
              Phone or WhatsApp number
            </label>
            <input
              id="consult-phone"
              required
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-[12px] bg-[#F7F1E7] border border-[#16293A]/15 px-4 py-3 text-[14px] text-[#1D2122] placeholder:text-[#565C5F]/75 focus:outline-none focus:border-[#E56431] focus:ring-2 focus:ring-[#E56431]/20"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="consult-destination"
              className="block text-[12px] font-medium text-[#1D2122] mb-1.5"
            >
              Preferred country
            </label>
            <select
              id="consult-destination"
              name="destination"
              value={formData.destination}
              onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
              className="w-full rounded-[12px] bg-[#F7F1E7] border border-[#16293A]/15 px-4 py-3 text-[14px] text-[#1D2122] focus:outline-none focus:border-[#E56431] focus:ring-2 focus:ring-[#E56431]/20"
            >
              {COUNTRY_OPTIONS.map((dest) => (
                <option key={dest} value={dest}>
                  {dest}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="consult-service"
              className="block text-[12px] font-medium text-[#1D2122] mb-1.5"
            >
              Service required
            </label>
            <select
              id="consult-service"
              name="service"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="w-full rounded-[12px] bg-[#F7F1E7] border border-[#16293A]/15 px-4 py-3 text-[14px] text-[#1D2122] focus:outline-none focus:border-[#E56431] focus:ring-2 focus:ring-[#E56431]/20"
            >
              {SERVICE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="consult-notes"
            className="block text-[12px] font-medium text-[#1D2122] mb-1.5"
          >
            Your academic background &amp; target intake
          </label>
          <textarea
            id="consult-notes"
            name="notes"
            rows={3}
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            placeholder="Share your qualification, preferred course, IELTS status, or questions..."
            className="w-full rounded-[12px] bg-[#F7F1E7] border border-[#16293A]/15 px-4 py-3 text-[14px] text-[#1D2122] placeholder:text-[#565C5F]/75 focus:outline-none focus:border-[#E56431] focus:ring-2 focus:ring-[#E56431]/20 resize-none"
          />
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-[12px] text-[#565C5F]">
            WhatsApp: {BUSINESS.phoneDisplay} · {BUSINESS.hoursSummary}
          </p>
          <ActionPill label="Send via WhatsApp" variant="accent" type="submit" />
        </div>
      </form>
    </div>
  );
};
