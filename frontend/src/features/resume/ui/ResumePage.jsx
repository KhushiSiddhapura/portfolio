import {
  Download,
  Printer,
  Phone,
  Mail,
  Linkedin,
  Github,
  MapPin,
} from 'lucide-react';
import useResume from '../hook/useResume';
import Loader from '../../../shared/ui/Loader';
import Button from '../../../shared/ui/Button';
import { useWebsiteSettings } from '../../../shared/context/WebsiteSettingsContext';

export const ResumePage = () => {
  const { profile, experience, skills, projects, achievements, loading, downloadOrPrint } =
    useResume();
  const settings = useWebsiteSettings();

  if (loading) {
    return <Loader text="Loading resume profile..." className="min-h-[50vh]" />;
  }

  return (
    <div className="w-full min-h-screen py-6 sm:py-10 md:py-12 bg-slate-100 text-zinc-900 transition-colors duration-200 print:py-0 print:bg-white print:min-h-0">
      <div className="resume-print-shell max-w-230 mx-auto px-3 sm:px-6 space-y-5 sm:space-y-8 print:space-y-0">
        {/* Top Control Bar (Hidden during print) */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl border border-slate-200 bg-white shadow-sm print:hidden">
          <div className="space-y-1">
            <h1 className="text-base sm:text-xl font-bold text-zinc-900 flex items-center gap-2">
              <span>{profile?.name} — Curriculum Vitae</span>
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
            <Button
              variant="outline"
              size="sm"
              icon={Printer}
              onClick={() => window.print()}
            >
              Print
            </Button>

            <Button
              variant="primary"
              size="sm"
              icon={Download}
              onClick={downloadOrPrint}
            >
              Download PDF Resume
            </Button>
          </div>
        </div>

        {/* ================= RESUME A4 SHEET (ALWAYS LIGHT THEME) ================= */}
        <div className="resume-a4-sheet bg-white text-zinc-900 p-4 sm:p-8 md:p-12 rounded-xl border border-slate-200/90 shadow-xl print:p-0 print:border-none print:shadow-none print:rounded-none">
          {/* 1. HEADER SECTION (Info on Left, Circular Portrait on Right) */}
          <div className="resume-header flex flex-col-reverse sm:flex-row items-center justify-between gap-4 sm:gap-6 pb-5 sm:pb-6 border-b border-zinc-200 print:border-zinc-300 print:flex">
            <div className="space-y-2 flex-1 min-w-0 text-center sm:text-left print:text-left">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-tight text-zinc-900 print:text-black font-sans break-words">
                {profile?.name}
              </h1>
              <h2 className="text-base sm:text-lg font-bold text-[#7C3AED] print:text-[#7C3AED]">
                {profile?.title}
              </h2>

              {/* Contact Information Bar */}
              <div className="flex flex-wrap items-center justify-center sm:justify-start print:justify-start gap-x-3 sm:gap-x-4 gap-y-1.5 text-xs text-zinc-600 print:text-zinc-700 pt-1">
                <a
                  href="tel:+918200886093"
                  className="flex items-center gap-1.5 hover:text-[#7C3AED] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>+91 8200886093</span>
                </a>

                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="flex items-center gap-1.5 hover:text-[#7C3AED] transition-colors min-w-0"
                >
                  <Mail className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span className="break-all">{settings.contactEmail}</span>
                </a>

                <a
                  href={settings.socialLinks.linkedin || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#7C3AED] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>LinkedIn Profile</span>
                </a>

                <a
                  href={settings.socialLinks.github || undefined}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 hover:text-[#7C3AED] transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>GitHub Profile</span>
                </a>

                <div className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
                  <span>{profile?.location}</span>
                </div>
              </div>
            </div>

            {/* Circular Portrait Photo (Top Right) */}
            <div className="shrink-0 self-center sm:self-auto">
              <div className="w-22 h-22 sm:w-28 sm:h-28 rounded-full border-2 border-[#7C3AED] p-0.5 shadow-sm overflow-hidden bg-slate-50">
                <img
                  src="/khushi.png"
                  alt={profile?.name}
                  className="w-full h-full object-cover object-top rounded-full"
                />
              </div>
            </div>
          </div>

          {/* 2. TWO-COLUMN LAYOUT BODY */}
          <div className="resume-a4-grid grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 pt-5 sm:pt-6">
            {/* ================= LEFT COLUMN (~58%) ================= */}
            <div className="md:col-span-7 space-y-6 sm:space-y-7 min-w-0">
              {/* SUMMARY */}
              <section className="space-y-2.5">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Summary
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-zinc-700 print:text-zinc-800 text-justify">
                  {profile?.resumeSummary || profile?.heroIntroduction || profile?.aboutIntroduction}
                </p>
              </section>

              {/* EXPERIENCE */}
              <section className="space-y-4">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Experience
                  </h3>
                </div>

                {experience.map((exp) => (
                  <div key={exp._id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h4 className="text-xs font-bold text-zinc-900 print:text-black">
                        {exp.position}
                      </h4>
                      <span className="text-[11px] font-semibold text-zinc-500 print:text-zinc-600 shrink-0">
                        {`${exp.startDate} – ${exp.currentlyWorking || !exp.endDate ? 'Present' : exp.endDate}`}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#7C3AED] print:text-[#7C3AED]">
                      {exp.organization}
                    </p>
                    {exp.location && (
                      <p className="text-[11px] text-zinc-500 print:text-zinc-600 italic">
                        {exp.location}
                      </p>
                    )}
                    {exp.description && (
                      <p className="text-xs text-zinc-700 print:text-zinc-800 pt-0.5">
                        {exp.description}
                      </p>
                    )}
                  </div>
                ))}
              </section>

              {/* EDUCATION */}
              <section className="space-y-3.5">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Education
                  </h3>
                </div>

                {(profile?.education || []).map((edu, idx) => (
                  <div
                    key={idx}
                    className={`space-y-1 ${idx > 0 ? 'pt-2 border-t border-zinc-100 print:border-zinc-200' : ''}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h4 className="text-xs font-bold text-zinc-900 print:text-black">
                        {edu.degree}
                      </h4>
                      <span className="text-[11px] font-semibold text-zinc-500 print:text-zinc-600 shrink-0">
                        {edu.duration}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-[#7C3AED] print:text-[#7C3AED]">
                      {edu.institution}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11px] text-zinc-600 print:text-zinc-700">
                      <span>Gujarat, India</span>
                      <span className="font-semibold text-zinc-800 print:text-black">
                        {edu.score || edu.description}
                      </span>
                    </div>
                  </div>
                ))}
              </section>
            </div>

            {/* ================= RIGHT COLUMN (~42%) ================= */}
            <div className="md:col-span-5 space-y-6 sm:space-y-7 min-w-0">
              {/* KEY ACHIEVEMENTS */}
              <section className="space-y-3">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Key Achievements
                  </h3>
                </div>

                <div className="space-y-3">
                  {achievements.map((ach) => (
                    <div key={ach._id} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] mt-1.5 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-zinc-900 print:text-black leading-tight">
                          {ach.title}
                        </h4>
                        <p className="text-[11px] text-zinc-600 print:text-zinc-700 leading-snug mt-0.5">
                          {ach.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* SKILLS */}
              <section className="space-y-3">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Skills
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill._id}
                      className="px-2.5 py-1 text-[11px] font-semibold rounded-md border border-slate-200 print:border-zinc-400 bg-slate-50 print:bg-white text-zinc-800 print:text-black shadow-2xs"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>

              {/* PROJECTS */}
              <section className="space-y-4">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Projects
                  </h3>
                </div>

                {projects.slice(0, 3).map((proj) => (
                  <div key={proj._id} className="space-y-1.5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                      <h4 className="text-xs font-bold text-zinc-900 print:text-black">
                        {proj.title}
                      </h4>
                      <span className="text-[11px] font-semibold text-zinc-500 print:text-zinc-600 shrink-0">
                        Recent
                      </span>
                    </div>
                    <p className="text-[11px] text-zinc-600 print:text-zinc-700 italic">
                      {Array.isArray(proj.technologies) && proj.technologies.length > 0
                        ? proj.technologies.join(', ')
                        : proj.shortDescription || 'Full-stack application'}
                    </p>
                  </div>
                ))}
              </section>

              {/* EXTRA-CURRICULAR & WORKSHOPS */}
              <section className="space-y-2.5">
                <div className="border-b-2 border-zinc-900 print:border-black pb-1">
                  <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-900 print:text-black">
                    Activities & Workshops
                  </h3>
                </div>
                <ul className="list-disc pl-4 text-xs text-zinc-700 print:text-zinc-800 space-y-1">
                  {(profile?.resumeActivities || []).map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumePage;
