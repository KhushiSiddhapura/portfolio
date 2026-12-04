import { Link } from 'react-router-dom';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  CheckCircle2,
  FileText,
  Briefcase,
  Award,
  ArrowRight,
} from 'lucide-react';
import useAbout from '../hook/useAbout';
import Loader from '../../../shared/ui/Loader';
import RevealOnScroll from '../../../shared/ui/RevealOnScroll';

export const AboutPage = () => {
  const { profile, experience, achievements, loading } = useAbout();

  if (loading) {
    return <Loader text="Loading developer profile..." className="min-h-[50vh]" />;
  }

  return (
    <div className="w-full py-8 sm:py-12 md:py-20">
      <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          <div className="lg:col-span-8 space-y-3 sm:space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)] animate-hero-enter">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Developer Profile</span>
            </div>
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-tight animate-hero-enter-1">
              About Khushi Siddhapura
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[var(--text-secondary)] leading-relaxed animate-hero-enter-2">
              {profile?.aboutIntroduction}
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center lg:justify-end animate-hero-portrait">
            <div className="relative w-40 sm:w-52 md:w-56 aspect-4/5 flex items-center justify-center animate-float">
              <img
                src="/khushi.png"
                alt={profile?.name}
                className="w-full h-full object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        <RevealOnScroll className="p-5 sm:p-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] space-y-3 sm:space-y-4">
          <h2 className="text-lg sm:text-xl font-bold text-[var(--text)] flex items-center gap-2">
            <span className="w-2 h-5 bg-[var(--primary)] rounded-full shrink-0" />
            Developer Journey & Growth
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed whitespace-pre-line">
            {profile?.developerJourney}
          </p>
        </RevealOnScroll>

        <div className="space-y-5 sm:space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] flex items-center gap-2.5">
            <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--primary)] shrink-0" />
            Education
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {profile?.education?.map((edu, idx) => (
              <RevealOnScroll key={idx} delay={idx * 80} className="h-full">
                <div className="h-full p-5 sm:p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--surface-alt)] text-[var(--primary)] border border-[var(--primary-border)]">
                      {edu.duration || 'Pursuing'}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-[var(--text)]">{edu.degree}</h3>
                  <p className="text-xs font-semibold text-[var(--primary)]">{edu.institution}</p>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-8">
          <RevealOnScroll direction="left" className="h-full">
            <div className="h-full p-5 sm:p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-4">
              <h3 className="text-base font-bold text-[var(--text)] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[var(--primary)]" />
                Technical Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {(profile?.technicalInterests || []).map((interest, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--surface-alt)] text-[var(--primary)] border border-[var(--primary-border)] hover:bg-[var(--primary)] hover:text-white transition-colors flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" className="h-full">
            <div className="h-full p-5 sm:p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-4">
              <h3 className="text-base font-bold text-[var(--text)] flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[var(--primary)] shrink-0" />
                Current Learning Focus
              </h3>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {profile?.currentLearningFocus}
              </p>
            </div>
          </RevealOnScroll>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] flex items-center gap-2.5">
              <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--primary)] shrink-0" />
              Practical Experience
            </h2>
            <Link
              to="/experience"
              className="text-xs font-semibold text-[var(--primary)] hover:underline flex items-center gap-1"
            >
              <span>View Experience Timeline</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
            {experience.map((exp, idx) => (
              <RevealOnScroll key={exp._id} delay={idx * 80} className="h-full">
                <div className="h-full p-5 sm:p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-2">
                  <span className="text-xs font-semibold text-[var(--primary)]">{exp.startDate} - {exp.endDate || 'Present'}</span>
                  <h3 className="font-bold text-base text-[var(--text)]">{exp.position}</h3>
                  <p className="text-xs font-medium text-[var(--text-secondary)]">{exp.organization}</p>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{exp.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <div className="space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl sm:text-2xl font-bold text-[var(--text)] flex items-center gap-2.5">
              <Award className="w-5 h-5 sm:w-6 sm:h-6 text-[var(--primary)] shrink-0" />
              Honors & Competitions
            </h2>
            <Link
              to="/achievements"
              className="text-xs font-semibold text-[var(--primary)] hover:underline flex items-center gap-1"
            >
              <span>View All Achievements</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {achievements.map((ach, idx) => (
              <RevealOnScroll key={ach._id} direction="scale" delay={idx * 80} className="h-full">
                <div className="h-full p-5 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-2">
                  <span className="text-[10px] font-semibold uppercase text-[var(--primary)] bg-[var(--surface-alt)] px-2 py-0.5 rounded border border-[var(--primary-border)]">
                    {ach.category}
                  </span>
                  <h3 className="font-bold text-sm text-[var(--text)]">{ach.title}</h3>
                  <p className="text-xs text-[var(--text-muted)] line-clamp-2">{ach.description}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>

        <RevealOnScroll>
          <div className="p-5 sm:p-8 rounded-2xl border border-[var(--primary-border)] bg-[var(--surface-alt)] flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-bold text-[var(--text)]">Looking for Full Resume Details?</h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Download or view the verified PDF curriculum vitae including detailed academic coursework and project briefs.
            </p>
          </div>
          <Link
            to="/resume"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold text-white bg-[var(--primary)] hover:bg-[var(--primary-hover)] shadow-xs transition-colors shrink-0"
          >
            <FileText className="w-4 h-4" />
            <span>View Resume</span>
          </Link>
          </div>
        </RevealOnScroll>
      </div>
    </div>
  );
};

export default AboutPage;

