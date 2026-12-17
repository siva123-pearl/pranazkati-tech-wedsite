import React from 'react';
import { SeoHead } from '../components/SeoHead';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Privacy Policy | Pranazakti Technology"
        description="Privacy Policy for Pranazakti Technology (www.pranazakti.com) detailing how enquiry data and privacy preferences are handled."
        canonicalPath="/privacy-policy"
      />
      <section className="pt-28 pb-20 sm:pt-36 bg-[#080D1B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 border-b border-white/10 pb-8">
            <p className="text-xs font-medium text-[#22D3EE]">Legal &amp; Compliance</p>
            <h1 className="font-display text-4xl font-semibold text-white">Privacy Policy</h1>
            <p className="text-sm text-slate-400">Pranazakti Technology · www.pranazakti.com</p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">1. Information We Collect</h2>
              <p>
                When you submit a consultation or project enquiry on www.pranazakti.com, we collect the contact and
                project information you voluntarily provide—such as your name, email address, phone number,
                organization name, selected service, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">2. How We Use Information</h2>
              <p>
                Your enquiry details are used strictly to evaluate your project requirements, communicate regarding
                your consultation request, and deliver contracted software, creative, or marketing services. We do not
                sell or rent personal contact records to third parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">3. Data Security &amp; Access Controls</h2>
              <p>
                Submitted enquiries are validated server-side for spam prevention and stored with strict access rules so
                only authorized Pranazakti Technology administrators can review and respond to enquiries.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">4. Analytics &amp; Consent</h2>
              <p>
                Any measurement or marketing pixels configured for pranazakti.com are operated in accordance with
                applicable regional privacy and consent standards.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">5. Your Rights &amp; Contact</h2>
              <p>
                You may request access to, correction of, or deletion of your submitted enquiry records by contacting
                us through our Contact Us page or emailing contact@pranazakti.com.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};

export const TermsConditionsPage: React.FC = () => {
  return (
    <>
      <SeoHead
        title="Terms & Conditions | Pranazakti Technology"
        description="Terms and Conditions governing the use of Pranazakti Technology digital properties and engagement inquiries."
        canonicalPath="/terms-and-conditions"
      />
      <section className="pt-28 pb-20 sm:pt-36 bg-[#080D1B]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-3 border-b border-white/10 pb-8">
            <p className="text-xs font-medium text-[#22D3EE]">Legal &amp; Compliance</p>
            <h1 className="font-display text-4xl font-semibold text-white">Terms &amp; Conditions</h1>
            <p className="text-sm text-slate-400">Pranazakti Technology · www.pranazakti.com</p>
          </div>

          <div className="space-y-6 text-sm sm:text-base text-slate-300 leading-relaxed">
            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">1. Acceptance of Terms</h2>
              <p>
                By accessing or using www.pranazakti.com, you agree to comply with these Terms &amp; Conditions and all
                applicable laws and regulations.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">2. Intellectual Property</h2>
              <p>
                All brand marks, software showcases, creative studio reels, text, and visual designs published on this
                website are the intellectual property of Pranazakti Technology unless explicitly stated otherwise.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">3. Project Engagements</h2>
              <p>
                Submitting an enquiry or consultation request does not create a binding service contract. Formal
                software development, creative production, and marketing engagements are governed by separate written
                proposals and master service agreements.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="font-display text-xl font-semibold text-white">4. Acceptable Use</h2>
              <p>
                Visitors may not attempt unauthorized access to administrative consoles, automated scraping, or
                submission of malicious payloads through website forms.
              </p>
            </section>
          </div>
        </div>
      </section>
    </>
  );
};
