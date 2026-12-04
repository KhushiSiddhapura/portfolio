import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Github,
  ExternalLink,
  Code2,
  Sparkles,
} from 'lucide-react';
import useHome from '../hook/useHome';
import VisibleLongWave from '../../../shared/components/svg/VisibleLongWave';
import { Skeleton } from '../../../shared/ui/Loader';

export const HomePage = () => {
  const { profile, featuredProjects, skillsGrouped, loading } = useHome();

  return (
    <div className="w-full overflow-hidden">
      {/* 1. HERO SECTION - AESTHETIC & EDITORIAL */}
      <section className="relative bg-[var(--background)] overflow-hidden max-w-full">
        {/* Soft Aesthetic Aurora & Diffused Glow Background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-24 -left-20 w-[22rem] h-[22rem] sm:w-[34rem] sm:h-[34rem] rounded-full bg-linear-to-br from-purple-400/20 via-fuchsia-300/10 to-transparent blur-[90px] sm:blur-[110px]" />
          <div className="absolute bottom-0 right-[2%] w-[24rem] h-[24rem] sm:w-[36rem] sm:h-[36rem] rounded-full bg-linear-to-tl from-[var(--primary)]/25 via-violet-400/15 to-indigo-300/10 blur-[100px] sm:blur-[120px]" />
          <div className="absolute top-1/3 left-1/3 w-[18rem] h-[14rem] sm:w-[26rem] sm:h-[20rem] rounded-full bg-indigo-400/10 blur-[80px] sm:blur-[100px]" />
          <div className="absolute inset-0 bg-linear-to-b from-transparent via-[var(--primary)]/[0.02] to-[var(--primary)]/[0.06]" />
        </div>

        {/* Center Stage Container */}
        <div className="relative max-w-275 mx-auto px-4 sm:px-6 pt-8 sm:pt-0 pb-10 min-h-[430px] sm:min-h-[460px] md:min-h-[500px] flex flex-col items-center sm:items-start justify-end z-10 select-none overflow-hidden">
          {/* Editorial Typography + Tagline Block */}
          <div className="relative sm:absolute sm:top-[52%] md:top-[54%] sm:left-0 sm:-translate-y-1/2 w-full max-w-full overflow-hidden text-center sm:text-left pointer-events-none select-none z-20 sm:z-0 px-1 sm:px-6 space-y-2 sm:space-y-3">
            {/* Minimal Eyebrow Role Label */}
            <div className="inline-flex items-center justify-center sm:justify-start gap-2.5">
              <span className="hidden sm:inline-block w-7 h-[1.5px] rounded-full bg-linear-to-r from-[var(--primary)] to-violet-400" />
              <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[var(--primary)]/90">
                Full-Stack Developer &bull; UI/UX Crafter
              </span>
            </div>

            {/* Main Display Name */}
            <h1 className="font-black tracking-[-0.035em] uppercase leading-[0.94] select-none bg-linear-to-r from-purple-600/95 via-violet-500/75 to-indigo-400/55 bg-clip-text text-transparent text-[clamp(2.15rem,10.5vw,3.35rem)] sm:text-[clamp(2.8rem,7.2vw,4.75rem)] md:text-[clamp(3.75rem,7.6vw,5.75rem)] lg:text-[clamp(5.25rem,8.2vw,8.75rem)]">
              KHUSHI <br />
              SIDDHAPURA
            </h1>

            {/* Soft Aesthetic One-Line Hook */}
            <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]/85 max-w-xs sm:max-w-md mx-auto sm:mx-0 tracking-wide leading-relaxed">
              Turning thoughtful design into clean, scalable web experiences.
            </p>
          </div>

          {/* Right-Aligned Portrait with Soft Backlit Rim Glow */}
          <div className="relative z-10 flex flex-col items-center sm:items-end justify-end w-full mt-2 sm:mt-0">
            <div className="absolute bottom-8 sm:bottom-12 right-auto sm:right-8 w-60 h-60 sm:w-88 sm:h-88 md:w-96 md:h-96 bg-linear-to-tr from-[var(--primary)]/30 via-fuchsia-400/15 to-indigo-300/20 rounded-full blur-3xl opacity-80 pointer-events-none" />

            <img
              src="/khushi.png"
              alt={profile?.name || 'Khushi Siddhapura'}
              className="relative z-10 translate-y-12 sm:translate-y-20 md:translate-y-8 h-72 sm:h-104 md:h-116 lg:h-120 w-auto max-w-full object-contain object-bottom select-none pointer-events-none"
            />
          </div>
        </div>

        {/* Sweeping Visible Long Wave at the Bottom */}
        <div className="absolute bottom-0 inset-x-0 z-20">
          <VisibleLongWave
            fill="var(--surface)"
            height="clamp(52px, 8vw, 84px)"
            accentColor="#7C3AED"
            secondaryColor="#8B5CF6"
          />
        </div>
      </section>

      {/* 2. ABOUT PREVIEW SECTION */}
      <section className="bg-[var(--surface)] relative pt-6 sm:pt-4">
        <div className="max-w-300 mx-auto pb-20 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>About Developer</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight leading-tight">
                Curiosity, Problem-Solving & Hands-on Development
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                {profile?.aboutIntroduction ||
                  'A passionate Information Technology student interested in full-stack web development, building practical applications, exploring new technologies, and creating useful digital experiences.'}
              </p>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] transition-colors"
                >
                  <span>Read Full Developer Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary-border)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--primary-border)] text-[var(--primary)] flex items-center justify-center font-bold text-sm shadow-2xs">
                  01
                </div>
                <h4 className="font-bold text-sm text-[var(--text)]">Education at BVM</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Pursuing B.Tech in Information Technology at Birla Vishvakarma Mahavidyalaya (BVM), Gujarat.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary-border)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--primary-border)] text-[var(--primary)] flex items-center justify-center font-bold text-sm shadow-2xs">
                  02
                </div>
                <h4 className="font-bold text-sm text-[var(--text)]">Full-Stack Focus</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  React.js, Node.js, Express, MongoDB, PHP, and MySQL for robust, end-to-end digital solutions.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary-border)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--primary-border)] text-[var(--primary)] flex items-center justify-center font-bold text-sm shadow-2xs">
                  03
                </div>
                <h4 className="font-bold text-sm text-[var(--text)]">Practical Experience</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Web Development Intern at My Job Grow, actively contributing to modern web engineering workflows.
                </p>
              </div>

              <div className="p-6 rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary-border)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[var(--surface-alt)] border border-[var(--primary-border)] text-[var(--primary)] flex items-center justify-center font-bold text-sm shadow-2xs">
                  04
                </div>
                <h4 className="font-bold text-sm text-[var(--text)]">Competitions & UI/UX</h4>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  Awarded 2nd rank in Cracking the Code and top 3 in college Figma UI/UX design challenges.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <VisibleLongWave fill="var(--background)" height="clamp(50px, 8vw, 80px)" accentColor="#6D28D9" secondaryColor="#A78BFA" />
        </div>
      </section>

      {/* 3. FEATURED PROJECTS SECTION */}
      <section className="pt-14 pb-20 sm:py-24 bg-[var(--background)] relative">
        <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)] mb-2">
                <Code2 className="w-3.5 h-3.5" />
                <span>Selected Works</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight">
                Featured Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary)] hover:text-[var(--primary-hover)] self-start md:self-auto"
            >
              <span>Explore All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 space-y-4">
                  <Skeleton className="w-full h-44" />
                  <Skeleton className="w-1/2 h-5" />
                  <Skeleton className="w-full h-12" />
                </div>
              ))}
            </div>
          ) : featuredProjects.length === 0 ? (
            <div className="text-center py-12 text-[var(--text-muted)] text-sm">
              No featured projects published yet. Check back soon!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <article
                  key={project._id}
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--card)] hover:border-[var(--primary)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div className="w-full h-48 bg-[var(--surface-alt)] relative overflow-hidden flex items-center justify-center border-b border-[var(--border)]">
                      {project.coverImage?.url ? (
                        <img
                          src={project.coverImage.url}
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="text-center p-6 space-y-2">
                          <Code2 className="w-8 h-8 text-[var(--primary)] mx-auto opacity-75" />
                          <span className="text-xs font-medium text-[var(--text-muted)] block">
                            {project.category}
                          </span>
                        </div>
                      )}
                      <span className="absolute top-3 right-3 text-[10px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[var(--card)]/90 backdrop-blur-xs text-[var(--primary)] border border-[var(--primary-border)] shadow-2xs">
                        {project.category}
                      </span>
                    </div>

                    <div className="p-5 space-y-3">
                      <h3 className="font-bold text-lg text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-[var(--text-secondary)] line-clamp-3 leading-relaxed">
                        {project.shortDescription}
                      </p>

                      {project.technologies?.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {project.technologies.slice(0, 4).map((tech, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-0.5 text-[11px] font-medium rounded-md bg-[var(--surface)] text-[var(--text-secondary)] border border-[var(--border)]"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="text-[10px] text-[var(--text-muted)] self-center">
                              +{project.technologies.length - 4}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-5 pt-0 border-t border-transparent flex items-center justify-between text-xs font-semibold">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="text-[var(--primary)] hover:text-[var(--primary-hover)] inline-flex items-center gap-1"
                    >
                      <span>View Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      {project.links?.github && (
                        <a
                          href={project.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Repository"
                          className="text-[var(--text-muted)] hover:text-[var(--text)] p-1"
                        >
                          <Github className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {project.links?.live && (
                        <a
                          href={project.links.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Live Demo"
                          className="text-[var(--text-muted)] hover:text-[var(--text)] p-1"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <VisibleLongWave fill="var(--surface)" height="clamp(50px, 8vw, 80px)" accentColor="#7C3AED" secondaryColor="#8B5CF6" />
        </div>
      </section>

      {/* 4. TECHNICAL SKILLS SECTION */}
      <section className="pt-14 pb-20 sm:py-24 bg-[var(--surface)] relative">
        <div className="max-w-300 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-16 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              <Code2 className="w-3.5 h-3.5" />
              <span>Technical Skills</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text)] tracking-tight">
              Tools & Technologies
            </h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Organized skill categories covering languages, client interfaces, backend APIs, databases, and development tooling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {skillsGrouped.map((group, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 sm:p-6 shadow-2xs space-y-4"
              >
                <h3 className="font-bold text-sm text-[var(--text)] border-b border-[var(--border)] pb-2.5 flex items-center gap-2">
                  <span className="w-1.5 h-4 bg-[var(--primary)] rounded-full" />
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills?.map((skill) => (
                    <div
                      key={skill._id}
                      className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--primary-border)] hover:border-[var(--primary)] transition-colors flex items-center gap-1.5"
                    >
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 inset-x-0">
          <VisibleLongWave fill="var(--background)" height="clamp(50px, 8vw, 80px)" accentColor="#5B21B6" secondaryColor="#7C3AED" />
        </div>
      </section>
    </div>
  );
};

export default HomePage;