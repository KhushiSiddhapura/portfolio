import { Briefcase, Building, MapPin } from 'lucide-react';
import useExperience from '../hook/useExperience';
import Loader from '../../../shared/ui/Loader';
import RevealOnScroll from '../../../shared/ui/RevealOnScroll';

export const ExperiencePage = () => {
  const { experience, loading } = useExperience();

  if (loading) {
    return <Loader text="Loading experience timeline..." className="min-h-[50vh]" />;
  }

  return (
    <div className="w-full py-8 sm:py-12 md:py-20">
      <div className="max-w-250 mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)] animate-hero-enter">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Career & Practical Experience</span>
          </div>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[var(--text)] tracking-tight leading-tight animate-hero-enter-1">
            Experience Timeline
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed animate-hero-enter-2">
            Hands-on internships, roles, and software engineering experience.
          </p>
        </div>

        <div className="relative border-l-2 border-[var(--primary-border)] ml-2 sm:ml-4 pl-6 sm:pl-8 space-y-6 sm:space-y-10">
          {experience.map((item, idx) => (
            <RevealOnScroll key={item._id} direction="right" delay={idx * 90}>
              <div className="relative group">
                <span className="absolute -left-7.75 sm:-left-9.75 top-1.5 w-4 h-4 rounded-full bg-[var(--background)] border-2 border-[var(--primary)] group-hover:scale-125 group-hover:bg-[var(--primary)] transition-all" />

                <div className="p-4 sm:p-6 rounded-xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)]/50 hover:shadow-md transition-all duration-300 space-y-3 shadow-2xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-1">
                  <h3 className="font-bold text-base sm:text-lg text-[var(--text)]">{item.position}</h3>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[var(--surface-alt)] text-[var(--primary)] border border-[var(--primary-border)] self-start sm:self-auto shrink-0">
                    {item.startDate} {item.endDate ? `- ${item.endDate}` : '(Current)'}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-medium text-[var(--text-muted)]">
                  <span className="flex items-center gap-1 text-[var(--primary)] font-medium">
                    <Building className="w-3.5 h-3.5 shrink-0" /> {item.organization}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 shrink-0" /> {item.location || 'Online / Remote'}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {item.description}
                </p>

                {item.technologies?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border)]">
                    {item.technologies.map((t, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 text-[11px] font-medium rounded-md bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;

