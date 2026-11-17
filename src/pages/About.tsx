import React, { useEffect } from 'react';
import {
  ArrowLeft,
  Info,
  Target,
  Search,
  Zap,
  Smartphone,
  MessageSquarePlus,
  Users,
  ShieldAlert,
  Building2,
  ArrowRight,
  Linkedin
} from 'lucide-react';

interface AboutProps {
  onBackToHome: () => void;
  onNavigate: (path: string) => void;
  onOpenFeedback: () => void;
  onOpenDisclaimer: () => void;
}

export const About: React.FC<AboutProps> = ({
  onBackToHome,
  onNavigate,
  onOpenFeedback,
  onOpenDisclaimer,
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
          About the Platform
        </span>
      </div>

      {/* Main Content Card */}
      <article className="bg-[#eef2f7] rounded-3xl p-6 sm:p-10 shadow-[10px_10px_24px_#cbd5e1,-10px_-10px_24px_#ffffff] border border-white/70 space-y-8">
        {/* Header Title Section */}
        <div className="border-b border-slate-200/80 pb-6 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_8px_#cbd5e1,-4px_-4px_8px_#ffffff] flex items-center justify-center text-indigo-600 shrink-0">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                About Exam Seat Finder
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Simplifying examination seating lookup for university students
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            Exam Seat Finder is a student-focused digital platform designed to simplify the examination seat lookup process. It allows students to find their assigned examination room and seat number using their admission number.
          </p>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            During busy university examination periods, scrolling through multi-page PDF seating charts on a mobile screen outside an exam hall can be stressful and slow. Our goal is to make accessing examination seating information simple, convenient and less time-consuming for students.
          </p>
        </div>

        {/* Mission & Core Purpose */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Target className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>Why Exam Seat Finder Was Built</h2>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl bg-[#eef2f7] shadow-[inset_2px_2px_5px_#cbd5e1,inset_-2px_-2px_5px_#ffffff] border border-white/80 space-y-2.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
            <p>
              University seating plans are often published in large tables spanning dozens of courses, rooms, and shifts. Finding a single admission number manually increases the risk of misreading a room code or shift timing under time pressure.
            </p>
            <p>
              Exam Seat Finder organizes the available seating schedule into a clean, single-input search experience so students can look up their room number, seat number, course code, examination date, and shift timing in seconds.
            </p>
          </div>
        </section>

        {/* Key Capabilities */}
        <section className="space-y-4">
          <h2 className="text-base sm:text-lg font-bold text-slate-800">
            What the Platform Offers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <Search className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Admission Number Search</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Look up examination seating information directly using your registered admission number without creating an account or signing in.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Organized Exam Cards</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Displays upcoming and completed examinations separately, highlighting room numbers, seat numbers, course codes, dates, and shifts clearly.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <Smartphone className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Mobile &amp; Desktop Ready</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Designed with responsive layouts and clear typography so students can check seating details quickly on smartphones, tablets, or laptops.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#eef2f7] shadow-[4px_4px_10px_#cbd5e1,-4px_-4px_10px_#ffffff] border border-white/70 space-y-2">
              <div className="w-9 h-9 rounded-xl bg-[#eef2f7] shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] flex items-center justify-center text-indigo-600">
                <MessageSquarePlus className="w-4 h-4" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">Feedback &amp; Issue Reporting</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Built-in feedback modal allowing students to share suggestions or report seating or lookup issues for timely review.
              </p>
            </div>
          </div>
        </section>

        {/* Independent Status & Official Verification Notice */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <ShieldAlert className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>Independent Student Convenience Tool</h2>
          </div>
          <div className="p-4 rounded-2xl bg-amber-50/70 border border-amber-200 text-amber-900 text-xs sm:text-sm space-y-2 leading-relaxed">
            <p>
              Exam Seat Finder is an informational convenience tool developed by students from the Department of AI &amp; ML (SoAI, Galgotias University). It is <strong>not</strong> an official university examination authority.
            </p>
            <p>
              All candidates must verify their examination room, seat number, reporting time, and schedule against the latest official university notifications and admit cards. Official university instructions always prevail in case of any discrepancy.
            </p>
          </div>
        </section>

        {/* Development Team */}
        <section className="space-y-4 pt-2 border-t border-slate-200/80">
          <div className="flex items-center gap-2 text-slate-800 font-bold text-base sm:text-lg">
            <Users className="w-5 h-5 text-indigo-600 shrink-0" />
            <h2>Project Team &amp; Mentorship</h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Exam Seat Finder is developed and maintained by <strong>Tanmay Kumar</strong> and <strong>Dibya Upadhyay</strong> from the Department of AI &amp; ML | SoAI, Galgotias University, under the mentorship of <strong>Dr. Gaurav Agarwal</strong>, <strong>Dr. Tarun Maini</strong>, and <strong>Ms. Priyanka Rai</strong>.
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
            <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium">
              <Building2 className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
              <span>Department of AI &amp; ML | SoAI, Galgotias University</span>
            </div>
          </div>
        </section>

        {/* Useful Internal Links */}
        <section className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-3">
          <a
            href="/how-it-works"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/how-it-works');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 border border-white/70 transition-all"
          >
            <span>How It Works</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/faq"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/faq');
            }}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] hover:shadow-[inset_2px_2px_4px_#cbd5e1,inset_-2px_-2px_4px_#ffffff] text-indigo-600 font-semibold text-xs sm:text-sm flex items-center gap-1.5 border border-white/70 transition-all"
          >
            <span>Read FAQs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <button
            type="button"
            onClick={onOpenFeedback}
            className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] transition-all cursor-pointer"
          >
            Feedback &amp; Issue Reporting
          </button>
          <button
            type="button"
            onClick={onOpenDisclaimer}
            className="px-4 py-2.5 rounded-xl bg-[#eef2f7] hover:bg-slate-100 text-slate-600 hover:text-slate-900 font-semibold text-xs sm:text-sm shadow-[3px_3px_8px_#cbd5e1,-3px_-3px_8px_#ffffff] border border-white/80 transition-all cursor-pointer"
          >
            View Disclaimer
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
