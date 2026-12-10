import React, { useEffect } from 'react';
import { ArrowLeft, Shield, Lock, Eye, Database, Cookie, Bell, Mail, FileText, CheckCircle2, AlertTriangle, ExternalLink } from 'lucide-react';

interface PrivacyPolicyProps {
  onBackToHome: () => void;
  onNavigate?: (path: string) => void;
  onOpenFeedback?: () => void;
}

export const PrivacyPolicy: React.FC<PrivacyPolicyProps> = ({
  onBackToHome,
  onNavigate,
  onOpenFeedback,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12 animate-fade-in space-y-8">
      {/* Top Navigation Bar */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToHome}
          className="group px-4 py-2.5 rounded-2xl bg-[#eef2f7] shadow-[5px_5px_10px_#cbd5e1,-5px_-5px_10px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-slate-700 hover:text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer border border-white/80"
        >
          <ArrowLeft className="w-4 h-4 text-indigo-600 group-hover:-translate-x-0.5 transition-transform" />
          <span>Back to Home</span>
        </button>

        <span className="text-xs font-semibold text-slate-400">
          Privacy Documentation
        </span>
      </div>

      {/* Main Document Card */}
      <article className="bg-[#eef2f7] rounded-3xl p-6 sm:p-10 shadow-[10px_10px_24px_#cbd5e1,-10px_-10px_24px_#ffffff] border border-white/70 space-y-8">
        {/* Header Title Section */}
        <div className="border-b border-slate-200/80 pb-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_8px_#cbd5e1,-4px_-4px_8px_#ffffff] flex items-center justify-center text-indigo-600 shrink-0">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                Privacy Policy
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Last updated: <span className="font-semibold text-slate-700">16 November 2026</span>
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            Exam Seat Finder (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;the portal&rdquo;), available at{' '}
            <a href="https://www.examseatfinder.online/" className="text-indigo-600 hover:underline font-semibold">
              https://www.examseatfinder.online/
            </a>
            , provides university students with quick access to examination room numbers, seat numbers, and exam schedules. This Privacy Policy accurately documents what information is processed when you use the site, how our backend and feedback tools work, and how cookies and advertising technologies operate.
          </p>
        </div>

        {/* Highlight Summary Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#eef2f7] shadow-[inset_2px_2px_5px_#cbd5e1,inset_-2px_-2px_5px_#ffffff] border border-white/80 space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Key Privacy Practices</span>
          </div>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-1.5 list-disc list-inside">
            <li><strong className="text-slate-800">No User Accounts or Login:</strong> Students do not register accounts, create passwords, or sign in.</li>
            <li><strong className="text-slate-800">Real-Time Admission Lookup Only:</strong> Admission numbers are used strictly to query the examination seating database for your matching records and are not saved in browser cookies or local storage by the app.</li>
            <li><strong className="text-slate-800">No Sale of Personal Data:</strong> We do not sell, rent, or trade student information.</li>
          </ul>
        </div>

        {/* Section 1: Information We Collect */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Database className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>1. Information Processed by the Application</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Based on the actual implementation of Exam Seat Finder, only the following categories of data are processed:
          </p>
          <div className="space-y-3 pt-1">
            <div className="p-3.5 rounded-xl bg-[#eef2f7] shadow-[inset_1px_1px_3px_#cbd5e1,inset_-1px_-1px_3px_#ffffff] text-xs sm:text-sm space-y-1">
              <span className="font-bold text-slate-800 block">A. Admission Number Search Queries</span>
              <p className="text-slate-600 leading-relaxed">
                When you enter your admission number and click &ldquo;Find My Seat,&rdquo; the trimmed uppercase admission number is sent via an encrypted HTTPS query to our Supabase database (and our Supabase Edge Function fallback if needed) to retrieve matching rows from the examination seating table. The application does not create user accounts or persist your search history in browser storage.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#eef2f7] shadow-[inset_1px_1px_3px_#cbd5e1,inset_-1px_-1px_3px_#ffffff] text-xs sm:text-sm space-y-1">
              <span className="font-bold text-slate-800 block">B. Feedback &amp; Issue Reporting Submissions</span>
              <p className="text-slate-600 leading-relaxed">
                If you voluntarily submit the Feedback &amp; Issue Reporting form, we collect your star rating (1–5), selected category (Appreciation, Suggestion, or Report an Issue), and comments. For Appreciation and Suggestion, your Name is optional and no Email field is displayed. When you select &ldquo;Report an Issue,&rdquo; both your Name and Email Address are required so the team can follow up on the reported issue. Submissions are transmitted to a Google Apps Script endpoint and stored in a dedicated feedback Google Sheet.
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-[#eef2f7] shadow-[inset_1px_1px_3px_#cbd5e1,inset_-1px_-1px_3px_#ffffff] text-xs sm:text-sm space-y-1">
              <span className="font-bold text-slate-800 block">C. Standard Hosting &amp; Aggregate Analytics Data</span>
              <p className="text-slate-600 leading-relaxed">
                Our cloud hosting infrastructure (Cloudflare Workers &amp; Pages) and Vercel Analytics automatically process standard web request metadata such as page paths, referrer headers, device/browser type, and general geographic region in aggregate form to keep the website reliable and measure page performance.
              </p>
            </div>
          </div>
        </section>

        {/* Section 2: How We Use Information */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Eye className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>2. How Information Is Used</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Information processed through Exam Seat Finder is used solely for:
          </p>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside pl-1">
            <li>Looking up and displaying your examination room number, seat number, course code, exam date, and shift timing.</li>
            <li>Reviewing student feedback, investigating reported seating or course code issues, and replying to issue reports when an email address is provided.</li>
            <li>Monitoring application uptime, preventing automated abuse, and improving mobile and desktop responsiveness.</li>
          </ul>
        </section>

        {/* Section 3: Third-Party Services & Integrations */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <ExternalLink className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>3. Third-Party Infrastructure &amp; Services</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            The application relies on the following verified third-party services:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 rounded-2xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/70 space-y-1">
              <span className="font-bold text-slate-800 text-xs block">Supabase (Database &amp; Edge Functions)</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Hosts the read-only examination seating dataset queried during admission number lookups. Session persistence is explicitly disabled in the Supabase client (<code className="font-mono text-[11px] text-slate-700 bg-slate-200/70 px-1 py-0.5 rounded">persistSession: false</code>).
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/70 space-y-1">
              <span className="font-bold text-slate-800 text-xs block">Google Apps Script &amp; Google Sheets</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Receives voluntary feedback and issue reports submitted from the modal and stores them for review and resolution.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/70 space-y-1">
              <span className="font-bold text-slate-800 text-xs block">Cloudflare Hosting &amp; Vercel Analytics</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Serves the web application over HTTPS and collects privacy-focused aggregate traffic and performance metrics.
              </p>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/70 space-y-1">
              <span className="font-bold text-slate-800 text-xs block">Google AdSense</span>
              <p className="text-slate-500 text-xs leading-relaxed">
                Configured with publisher ID <code className="font-mono text-[11px] text-slate-700 bg-slate-200/70 px-1 py-0.5 rounded">ca-pub-4993492005104720</code> to display Google-served advertisements on eligible informational content pages.
              </p>
            </div>
          </div>
        </section>

        {/* Section 4: Cookies & Advertising Policy */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Cookie className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>4. Cookies &amp; Advertising Disclosures</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Exam Seat Finder itself does not set authentication or user-tracking cookies. However, third-party services integrated into the site may use cookies or similar technologies:
          </p>
          <ul className="text-xs sm:text-sm text-slate-600 space-y-2 list-disc list-inside pl-1">
            <li><strong className="text-slate-800">Third-Party Advertising Vendors:</strong> Third-party vendors, including Google, use cookies to serve ads based on a user&rsquo;s prior visits to this website or other websites on the Internet.</li>
            <li><strong className="text-slate-800">Google Advertising Cookies:</strong> Google&rsquo;s use of advertising cookies enables it and its partners to serve ads to users based on their visit to this site and/or other sites on the Internet.</li>
            <li><strong className="text-slate-800">Managing Ad Preferences:</strong> Users may opt out of personalized advertising by visiting{' '}
              <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">
                Google Ads Settings
              </a>
              {' '}or{' '}
              <a href="https://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 underline font-semibold">
                www.aboutads.info
              </a>.
            </li>
          </ul>
        </section>

        {/* Section 5: Data Security & Retention */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Lock className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>5. Data Security &amp; Retention</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            All communication between your browser, Supabase, and Google Apps Script occurs over encrypted HTTPS connections. Admission number lookups are not persisted in client-side cookies or local storage. Feedback entries are retained only as long as needed to review suggestions and resolve reported issues.
          </p>
        </section>

        {/* Section 6: Student Rights & Official Notice */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Bell className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>6. Student Inquiries &amp; Official Notice</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If you submitted feedback or an issue report and would like us to remove your submitted comment, name, or email from our feedback sheet, please email us with the details of your submission.
          </p>
          <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>Official University Notice:</strong> Exam Seat Finder is an independent student convenience portal and is not an official university examination authority. Students must always verify examination details against official university notifications.
            </span>
          </div>
        </section>

        {/* Section 7: Changes to This Policy */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <FileText className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>7. Changes to This Privacy Policy</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We may update this Privacy Policy whenever we change how the portal operates or add new features. Any revisions will be posted directly on this page with an updated &ldquo;Last updated&rdquo; date.
          </p>
        </section>

        {/* Section 8: Contact Information */}
        <section className="pt-4 border-t border-slate-200/80 space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Mail className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>8. Contact Us</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            For questions, privacy requests, or concerns regarding this Privacy Policy, please contact us:
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="mailto:examseatfinder@gmail.com"
              className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 hover:text-indigo-700 font-semibold text-xs sm:text-sm flex items-center gap-2 transition-all border border-white/70"
            >
              <Mail className="w-4 h-4" />
              <span>examseatfinder@gmail.com</span>
            </a>
            {onOpenFeedback && (
              <button
                type="button"
                onClick={onOpenFeedback}
                className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] transition-all cursor-pointer"
              >
                Feedback &amp; Issue Reporting
              </button>
            )}
            {onNavigate && (
              <a
                href="/terms-and-conditions"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }}
                className="px-4 py-2.5 rounded-xl bg-[#eef2f7] hover:bg-slate-100 text-slate-600 hover:text-indigo-600 font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/80 transition-all"
              >
                Terms &amp; Conditions
              </a>
            )}
          </div>
        </section>
      </article>

      {/* Bottom Back Button */}
      <div className="flex items-center justify-center pt-2">
        <button
          type="button"
          onClick={onBackToHome}
          className="px-6 py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-bold text-xs sm:text-sm shadow-[5px_5px_12px_#cbd5e1,-5px_-5px_12px_#ffffff] transition-all flex items-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Seat Finder</span>
        </button>
      </div>
    </div>
  );
};
