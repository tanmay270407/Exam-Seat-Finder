import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Compass,
  Hash,
  Search,
  LayoutGrid,
  CheckCircle2,
  Clock,
  AlertCircle,
  ArrowRight
} from 'lucide-react';

interface HowItWorksProps {
  onBackToHome: () => void;
  onNavigate: (path: string) => void;
  onOpenFeedback: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({
  onBackToHome,
  onNavigate,
  onOpenFeedback,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const steps = [
    {
      step: '01',
      title: 'Enter Admission Number',
      description:
        'Type your registered university admission number accurately into the Admission Number field on the homepage. Spaces at the beginning or end are automatically trimmed, and matching is case-insensitive.',
      tip: 'Example format: 23SOCE1010038 (check your university ID card if unsure).',
      icon: Hash,
    },
    {
      step: '02',
      title: 'Submit Your Search',
      description:
        'Click the Find My Seat button (or press Enter) to look up your available examination seating allocations in the database.',
      tip: 'No account registration or password is required to perform a search.',
      icon: Search,
    },
    {
      step: '03',
      title: 'View Your Details',
      description:
        'Review your assigned examination room number and seat number displayed prominently on each card, along with the course code, examination date, and shift timing.',
      tip: 'Upcoming examinations appear at the top; completed examinations are organized below under Past Exams.',
      icon: LayoutGrid,
    },
    {
      step: '04',
      title: 'Verify Information',
      description:
        'Always confirm your room number, seat number, and exam timing against the latest official university notifications, notice boards, or your hall ticket prior to your exam.',
      tip: 'In the event of a last-minute room change by the university, official university instructions prevail.',
      icon: CheckCircle2,
    },
  ];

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
          Student Guide
        </span>
      </div>

      {/* Main Content Card */}
      <article className="bg-[#eef2f7] rounded-3xl p-6 sm:p-10 shadow-[10px_10px_24px_#cbd5e1,-10px_-10px_24px_#ffffff] border border-white/70 space-y-8">
        {/* Header */}
        <div className="border-b border-slate-200/80 pb-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_8px_#cbd5e1,-4px_-4px_8px_#ffffff] flex items-center justify-center text-indigo-600 shrink-0">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                How to Find Your Examination Seat
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                A simple four-step guide to checking your room and seat allocation
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            Exam Seat Finder is built to help students check their examination room and seat details quickly. Follow the four steps below before heading to your examination block.
          </p>
        </div>

        {/* 4 Steps Process */}
        <section className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-800">
            Step-by-Step Lookup Process
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {steps.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-5 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-extrabold font-mono text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-lg border border-indigo-100">
                        STEP {item.step}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200/70">
                    <p className="text-[11px] sm:text-xs text-slate-500 font-medium">
                      {item.tip}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Understanding Your Result Card */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Clock className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>Understanding Your Exam Result Card</h2>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl bg-[#eef2f7] shadow-[inset_2px_2px_5px_#cbd5e1,inset_-2px_-2px_5px_#ffffff] border border-white/80 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <ul className="space-y-2 list-disc list-inside">
              <li>
                <strong className="text-slate-800">Next Upcoming Exam vs. Past Exams:</strong> Examinations are sorted automatically using India Standard Time (IST). Upcoming exams are placed first so your immediate exam is always easiest to spot.
              </li>
              <li>
                <strong className="text-slate-800">Room &amp; Seat Numbers:</strong> Double-check both your block/room number and specific seat code before entering the hall.
              </li>
              <li>
                <strong className="text-slate-800">Course Code &amp; Shift:</strong> Confirm that the displayed course code and shift window match your registered subject for that exam date.
              </li>
            </ul>
          </div>
        </section>

        {/* What if no record is found */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <AlertCircle className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>Troubleshooting Search Results</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            If your admission number returns no match, verify there are no typos or missing digits. Seating records become searchable only after the latest university seating sheet has been uploaded. If an exam is scheduled soon and your entry is still missing or seems incorrect, verify on your university notice board and report the issue using our Feedback &amp; Issue Reporting tool.
          </p>
        </section>

        {/* Action Links */}
        <section className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onBackToHome}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] transition-all cursor-pointer flex items-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Seat Now</span>
          </button>
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faq');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 border border-white/70 transition-all"
          >
            <span>View FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenFeedback}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] hover:bg-slate-100 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/80 transition-all cursor-pointer"
          >
            Report an Issue
          </button>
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
