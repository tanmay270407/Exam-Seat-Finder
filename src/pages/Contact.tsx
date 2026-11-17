import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Mail,
  MessageSquarePlus,
  AlertTriangle,
  Linkedin,
  HelpCircle,
  ArrowRight
} from 'lucide-react';

interface ContactProps {
  onBackToHome: () => void;
  onNavigate: (path: string) => void;
  onOpenFeedback: () => void;
}

export const Contact: React.FC<ContactProps> = ({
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
          Support &amp; Inquiries
        </span>
      </div>

      {/* Main Content Card */}
      <article className="bg-[#eef2f7] rounded-3xl p-6 sm:p-10 shadow-[10px_10px_24px_#cbd5e1,-10px_-10px_24px_#ffffff] border border-white/70 space-y-8">
        {/* Header */}
        <div className="border-b border-slate-200/80 pb-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_8px_#cbd5e1,-4px_-4px_8px_#ffffff] flex items-center justify-center text-indigo-600 shrink-0">
              <Mail className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                Contact Us
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Reach out for technical support, feedback, or privacy inquiries
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            Have a suggestion to improve Exam Seat Finder, found a technical issue, or have questions about our policies? Use the verified contact channels below to connect with the maintenance team.
          </p>
        </div>

        {/* Contact Options Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Email Contact Card */}
          <div className="p-5 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <Mail className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-800">Email Support</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                For general inquiries, technical queries, or policy requests, send an email to our official project address:
              </p>
            </div>
            <a
              href="mailto:examseatfinder@gmail.com"
              className="w-fit px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 hover:text-indigo-700 font-bold text-xs sm:text-sm flex items-center gap-2 border border-white/70 transition-all"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span>examseatfinder@gmail.com</span>
            </a>
          </div>

          {/* Feedback & Issue Reporting Card */}
          <div className="p-5 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="w-10 h-10 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <h2 className="text-base font-bold text-slate-800">Feedback &amp; Issue Reporting</h2>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                To report a missing admission number, incorrect seating display, or share an appreciation/suggestion directly, use our in-app reporting form:
              </p>
            </div>
            <button
              type="button"
              onClick={onOpenFeedback}
              className="w-fit px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] transition-all cursor-pointer flex items-center gap-2"
            >
              <MessageSquarePlus className="w-4 h-4 shrink-0" />
              <span>Open Reporting Form</span>
            </button>
          </div>
        </section>

        {/* When to contact the university instead */}
        <section className="space-y-3">
          <div className="p-4 sm:p-5 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3 leading-relaxed">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1.5">
              <h2 className="font-bold text-amber-950">Important Note About Official Examination Queries</h2>
              <p>
                Exam Seat Finder is an independent student convenience tool and cannot modify official university seating assignments, hall tickets, exam dates, or debarment records.
              </p>
              <p>
                For urgent exam-day discrepancies, admit card issues, or room changes, please contact the appropriate university examination authority or examination cell directly.
              </p>
            </div>
          </div>
        </section>

        {/* Developer Profiles */}
        <section className="space-y-3 pt-2 border-t border-slate-200/80">
          <h2 className="text-base font-bold text-slate-800">Developers</h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Maintained by students from the Department of AI &amp; ML | SoAI, Galgotias University:
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href="https://www.linkedin.com/in/tanmay-kumar-219a322a9/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-xs font-bold text-slate-700 hover:text-indigo-600 flex items-center gap-2 border border-white/70 transition-all"
            >
              <span>Tanmay Kumar</span>
              <Linkedin className="w-3.5 h-3.5 text-[#0a66c2]" />
            </a>
            <a
              href="https://www.linkedin.com/in/dibya-upadhyay-659701388/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-xs font-bold text-slate-700 hover:text-indigo-600 flex items-center gap-2 border border-white/70 transition-all"
            >
              <span>Dibya Upadhyay</span>
              <Linkedin className="w-3.5 h-3.5 text-[#0a66c2]" />
            </a>
          </div>
        </section>

        {/* Quick Links */}
        <section className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faq');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 border border-white/70 transition-all"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Check FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/privacy-policy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy-policy');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-slate-600 hover:text-indigo-600 font-semibold text-xs sm:text-sm border border-white/70 transition-all"
          >
            Privacy Policy
          </a>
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
