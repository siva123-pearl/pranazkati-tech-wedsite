import React from 'react';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EnquiryForm } from '../components/EnquiryForm';
import { useSite } from '../context/SiteContext';
import { VERIFIED_COMPANY_INFO } from '../data/siteContent';

export const ContactPage: React.FC = () => {
  const { siteSettings } = useSite();

  const primaryPhone = siteSettings.phone || VERIFIED_COMPANY_INFO.phonePrimary;
  const secondaryPhone = VERIFIED_COMPANY_INFO.phoneSecondary;
  const displayEmail = siteSettings.email || VERIFIED_COMPANY_INFO.email;
  const displayAddress = siteSettings.address || VERIFIED_COMPANY_INFO.location;

  const primaryWaDigits = (siteSettings.whatsappNumber || primaryPhone).replace(/[^\d]/g, '');
  const secondaryWaDigits = secondaryPhone.replace(/[^\d]/g, '');

  const youtubeUrl = siteSettings.youtubeUrl || VERIFIED_COMPANY_INFO.youtubeUrl;
  const instagramUrl = siteSettings.instagramUrl || VERIFIED_COMPANY_INFO.instagramUrl;
  const facebookUrl = VERIFIED_COMPANY_INFO.facebookUrl;

  return (
    <>
      <SeoHead
        title="Contact Us | PranaZakti Technology"
        description="Contact PranaZakti Technology in Salem, Tamil Nadu to discuss MERN software, mobile apps, AI solutions, healthcare software, ERP, AI Creative Studio, 4K drone shoots, or digital marketing."
        canonicalPath="/contact"
        schemaType="ContactPage"
      />

      <section className="pt-28 pb-14 sm:pt-36 sm:pb-16 bg-[#080D1B] bg-architectural-grid border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="text-xs font-medium text-[#22D3EE]">Start a Conversation · {displayAddress}</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-white leading-tight max-w-2xl">
            Let&apos;s Discuss Your Next Digital Initiative.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
            Tell us about your software architecture, mobile app, AI automation, 4K &amp; drone production, or digital
            growth goals.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0A1022]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 bg-[#0E162B] border border-white/10 rounded-2xl p-6 sm:p-10">
            <h2 className="font-display text-2xl font-semibold text-white mb-2">Project Enquiry Form</h2>
            <p className="text-sm text-slate-400 mb-6">
              All fields marked with * are validated server-side and securely stored for our leadership review.
            </p>
            <EnquiryForm sourcePage="/contact" />
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#0E162B] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-5">
              <h2 className="font-display text-xl font-semibold text-white">Company Contact Details</h2>
              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Email</p>
                    <a
                      href={`mailto:${displayEmail}`}
                      className="text-white hover:text-[#22D3EE] transition-colors break-all"
                    >
                      {displayEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400">Phone &amp; WhatsApp Lines</p>
                    <div className="flex flex-col gap-1">
                      <a
                        href={`tel:${primaryPhone.replace(/[^\d+]/g, '')}`}
                        className="text-white hover:text-[#22D3EE] transition-colors"
                      >
                        {primaryPhone}
                      </a>
                      {secondaryPhone && secondaryPhone !== primaryPhone && (
                        <a
                          href={`tel:${secondaryPhone.replace(/[^\d+]/g, '')}`}
                          className="text-white hover:text-[#22D3EE] transition-colors"
                        >
                          {secondaryPhone}
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#22D3EE] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs text-slate-400">Studio &amp; Headquarters</p>
                    <p className="text-white">{displayAddress}</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2.5">
                {primaryWaDigits && (
                  <a
                    href={`https://wa.me/${primaryWaDigits}?text=${encodeURIComponent(
                      'Hello PranaZakti Technology, I would like to request a consultation.',
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-colors"
                  >
                    Chat on WhatsApp ({primaryPhone})
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {secondaryWaDigits && secondaryWaDigits !== primaryWaDigits && (
                  <a
                    href={`https://wa.me/${secondaryWaDigits}?text=${encodeURIComponent(
                      'Hello PranaZakti Technology, I would like to request a consultation.',
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-medium text-slate-100 bg-[#121D38] hover:bg-[#1B2B52] border border-white/15 rounded-lg transition-colors"
                  >
                    WhatsApp Secondary Line ({secondaryPhone})
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <p className="text-xs font-medium text-slate-400">Official Channels</p>
                <div className="flex flex-wrap gap-3 text-xs">
                  <a
                    href={youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-[#22D3EE] transition-colors"
                  >
                    YouTube ({VERIFIED_COMPANY_INFO.youtubeHandle})
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-[#22D3EE] transition-colors"
                  >
                    Instagram ({VERIFIED_COMPANY_INFO.instagramHandle})
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-slate-200 hover:text-[#22D3EE] transition-colors"
                  >
                    Facebook ({VERIFIED_COMPANY_INFO.facebookName})
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#0E162B] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-3">
              <h3 className="font-display text-lg font-semibold text-white">What Happens Next</h3>
              <ul className="space-y-2.5 text-sm text-slate-300">
                <li>01. Our engineering or studio lead reviews your requirements.</li>
                <li>02. We schedule a focused discovery call to clarify scope.</li>
                <li>03. You receive a clear architecture, timeline, and delivery plan.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
