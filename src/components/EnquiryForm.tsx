import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { submitEnquiry } from '../lib/firestore-service';
import { useSite } from '../context/SiteContext';

const SERVICE_OPTIONS = [
  'General Consultation',
  'Software Development',
  'Mobile App Development',
  'Website Development',
  'AI & Automation',
  'Healthcare Solutions',
  'ERP & Business Management',
  'AI Creative Studio',
  'AI Video Creation',
  'AI-Based Advertising',
  'Film Making & Production',
  '3D Animation',
  'Digital Marketing',
  'SEO Services',
  'Google Ads',
  'Meta Ads',
];

const SCOPE_OPTIONS = [
  'Exploring / Advisory',
  'Startup / MVP Build',
  'Growth & Campaign Retainer',
  'Enterprise System Architecture',
];

interface EnquiryFormProps {
  defaultService?: string;
  sourcePage: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({
  defaultService = 'General Consultation',
  sourcePage,
  compact = false,
  onSuccess,
}) => {
  const { siteSettings } = useSite();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [service, setService] = useState(defaultService);
  const [budget, setBudget] = useState('Exploring / Advisory');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (defaultService) {
      setService(defaultService);
    }
  }, [defaultService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMsg('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMsg('Please enter a valid work or personal email address.');
      return;
    }
    if (trimmedMessage.length < 10) {
      setErrorMsg('Please share a brief description of your project (at least 10 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        name: trimmedName,
        email: trimmedEmail,
        phone: phone.trim(),
        company: company.trim(),
        service,
        budget,
        message: trimmedMessage,
        sourcePage,
        website,
      });
      setSubmittedId(result.id);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setMessage('');
      onSuccess?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to submit your enquiry right now. Please try again.';
      setErrorMsg(msg.startsWith('{') ? 'Your enquiry could not be saved due to validation rules. Please verify all fields.' : msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    const whatsappDigits = (siteSettings.whatsappNumber || '').replace(/[^\d]/g, '');
    return (
      <div className="bg-[#121D38]/70 border border-emerald-500/30 rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <h3 className="font-display text-lg font-semibold text-white">Enquiry Received</h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              Thank you for contacting Pranazakti Technology. Your request for{' '}
              <span className="text-white font-medium">{service}</span> has been recorded. Our engineering and
              creative leadership team will review your goals and respond promptly.
            </p>
            <p className="font-mono-tabular text-xs text-slate-400">Reference: {submittedId}</p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setSubmittedId(null)}
            className="px-4 py-2 text-xs font-medium text-white bg-white/10 hover:bg-white/15 rounded-lg transition-colors"
          >
            Submit Another Enquiry
          </button>
          {whatsappDigits && (
            <a
              href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                `Hello Pranazakti Technology, I just submitted enquiry ${submittedId} regarding ${service}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              Continue on WhatsApp
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field for spam protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="pz-website-hp">Website</label>
        <input
          id="pz-website-hp"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-rose-500/10 border border-rose-500/30 text-sm text-rose-200"
        >
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="enq-name" className="block text-xs font-medium text-slate-300 mb-1.5">
            Full Name *
          </label>
          <input
            id="enq-name"
            type="text"
            required
            maxLength={120}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE]"
          />
        </div>

        <div>
          <label htmlFor="enq-email" className="block text-xs font-medium text-slate-300 mb-1.5">
            Email Address *
          </label>
          <input
            id="enq-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE]"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="enq-phone" className="block text-xs font-medium text-slate-300 mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            id="enq-phone"
            type="tel"
            maxLength={30}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 or international number"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE]"
          />
        </div>

        <div>
          <label htmlFor="enq-company" className="block text-xs font-medium text-slate-300 mb-1.5">
            Company / Organization
          </label>
          <input
            id="enq-company"
            type="text"
            maxLength={120}
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Organization name"
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE]"
          />
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'sm:grid-cols-2'} gap-4`}>
        <div>
          <label htmlFor="enq-service" className="block text-xs font-medium text-slate-300 mb-1.5">
            Service Required *
          </label>
          <select
            id="enq-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22D3EE]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="enq-budget" className="block text-xs font-medium text-slate-300 mb-1.5">
            Project Scope
          </label>
          <select
            id="enq-budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white focus:outline-none focus:border-[#22D3EE]"
          >
            {SCOPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="enq-message" className="block text-xs font-medium text-slate-300 mb-1.5">
          Project Requirements &amp; Timeline *
        </label>
        <textarea
          id="enq-message"
          required
          rows={compact ? 3 : 4}
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe what you want to build, launch, or automate..."
          className="w-full px-3.5 py-2.5 text-sm bg-[#080D1B] border border-white/15 rounded-lg text-white placeholder:text-slate-500 focus:outline-none focus:border-[#22D3EE] resize-y"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Submitting...
          </>
        ) : (
          <>
            <Send className="w-4 h-4" />
            Submit Project Enquiry
          </>
        )}
      </button>
    </form>
  );
};
