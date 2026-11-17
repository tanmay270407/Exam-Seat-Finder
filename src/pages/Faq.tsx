import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  HelpCircle,
  ChevronDown,
  MessageSquarePlus,
  Mail,
  ArrowRight
} from 'lucide-react';

export interface FaqItem {
  question: string;
  answer: string;
}

export const EXAM_FAQS: FaqItem[] = [
  {
    question: '1. What is Exam Seat Finder?',
    answer:
      'Exam Seat Finder is a student-focused digital platform designed to simplify looking up examination seating arrangements. Instead of manually searching through long university seating spreadsheets or PDFs, students can enter their admission number to view their assigned room number, seat number, course code, exam date, and shift timing.',
  },
  {
    question: '2. How can I find my examination seat?',
    answer:
      'Go to the homepage, enter your registered admission number into the Admission Number input field, and click the "Find My Seat" button. If seating records are available for your admission number, your upcoming and completed exams will appear immediately. You should always confirm those details against the latest official university notification before entering the exam hall.',
  },
  {
    question: '3. Which information is required to search?',
    answer:
      'Only your registered university admission number is required to look up your seating details. You do not need to create an account, enter a password, or provide personal contact information to run a search.',
  },
  {
    question: '4. What should I do if my admission number is not found?',
    answer:
      'First, double-check your admission number for typos, missing characters, or extra digits and try again. If it still shows no matching record, the latest seating chart for your examination or course may not have been published or uploaded yet. Check official university examination notices and notice boards, and you can also notify us using the "Feedback & Issue Reporting" button.',
  },
  {
    question: '5. What should I do if my seat information appears incorrect?',
    answer:
      'Because room assignments or seating plans can be revised by the university prior to an exam, always verify your seat details against the official university notification, hall ticket, or examination notice board. Official university instructions prevail in every case. Please report any discrepancy immediately to the appropriate university examination authority and let us know via "Report an Issue" so we can inspect the displayed data.',
  },
  {
    question: '6. Is Exam Seat Finder an official university examination authority?',
    answer:
      'No. Exam Seat Finder is an independent student convenience tool created by students from the Department of AI & ML (SoAI, Galgotias University) to help make seating lookup faster and easier. It is not an official university examination authority, and students must verify all examination schedules and room assignments through official university channels.',
  },
];

interface FaqProps {
  onBackToHome: () => void;
  onNavigate: (path: string) => void;
  onOpenFeedback: () => void;
}

export const Faq: React.FC<FaqProps> = ({
  onBackToHome,
  onNavigate,
  onOpenFeedback,
}) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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
          Help &amp; Support
        </span>
      </div>

      {/* Main Content Card */}
      <article className="bg-[#eef2f7] rounded-3xl p-6 sm:p-10 shadow-[10px_10px_24px_#cbd5e1,-10px_-10px_24px_#ffffff] border border-white/70 space-y-8">
        {/* Header */}
        <div className="border-b border-slate-200/80 pb-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_8px_#cbd5e1,-4px_-4px_8px_#ffffff] flex items-center justify-center text-indigo-600 shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                Frequently Asked Questions
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Answers to common questions about searching examination seats and verifying details
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            Find clear answers below about how Exam Seat Finder works, what information is required, and how to confirm your official examination details.
          </p>
        </div>

        {/* Interactive Accessible Accordion */}
        <section className="space-y-3" aria-label="Frequently Asked Questions">
          {EXAM_FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-page-panel-${idx}`;
            const buttonId = `faq-page-btn-${idx}`;
            return (
              <div
                key={faq.question}
                className="rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 overflow-hidden transition-all"
              >
                <h2>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left cursor-pointer hover:text-indigo-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/40"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-800">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-indigo-600 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h2>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-5 pb-4 pt-1 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200/60"
                  >
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </section>

        {/* Still Have Questions */}
        <section className="pt-4 border-t border-slate-200/80 space-y-3">
          <h2 className="text-base sm:text-lg font-bold text-slate-800">
            Still Need Help?
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If your question is not answered above or you noticed an issue with a seating record, reach out using our feedback form or email us directly.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenFeedback}
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] transition-all cursor-pointer flex items-center gap-2"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>Feedback &amp; Issue Reporting</span>
            </button>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/contact');
              }}
              className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 border border-white/70 transition-all"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Us</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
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
