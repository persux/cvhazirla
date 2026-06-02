import type { ProfileData } from "@/lib/validators/profile";
import { getPublicUrl } from "@/lib/storage";

interface ThemeProps {
  profile: ProfileData;
  aiContent: Record<string, unknown>;
  portfolio: { title: string; subdomain: string | null };
}

export function AuroraTheme({ profile, aiContent }: ThemeProps) {
  const hero = aiContent?.hero as Record<string, string> | undefined;
  const about = aiContent?.about as string | undefined;
  const skillGroups = aiContent?.skillGroups as Record<string, string[]> | undefined;
  const photoUrl = profile.photoKey ? getPublicUrl(profile.photoKey) : null;

  const initials = profile.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#0a0a16] text-white font-sans">
      {/* Navigation */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b border-white/5 px-6 py-4"
        style={{ background: "rgba(10,10,22,0.85)" }}
        role="navigation"
        aria-label="Portföy navigasyon"
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span
            className="font-bold text-lg"
            style={{
              background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {profile.fullName}
          </span>
          <div className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            {[
              { href: "#hakkimda", label: "Hakkımda" },
              { href: "#deneyim", label: "Deneyim" },
              { href: "#beceriler", label: "Beceriler" },
              { href: "#projeler", label: "Projeler" },
              { href: "#iletisim", label: "İletişim" },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="hover:text-white transition-colors duration-200 relative group"
              >
                {item.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-purple-400 to-cyan-400 group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>
          {profile.contact?.email && (
            <a
              href={`mailto:${profile.contact.email}`}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-sm text-white transition-all duration-200 hover:scale-[1.03]"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #6366f1)",
                boxShadow: "0 0 12px rgba(124,58,237,0.25)",
              }}
              aria-label="İletişim kur"
            >
              İletişim Kur
            </a>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden" aria-label="Hero bölüm">
        {/* Orbs */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute top-20 left-1/4 w-[500px] h-[500px] rounded-full opacity-15"
            style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)", filter: "blur(80px)" }} />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full opacity-10"
            style={{ background: "radial-gradient(circle, #06b6d4, transparent 70%)", filter: "blur(80px)" }} />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            {/* Photo */}
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={`${profile.fullName} profil fotoğrafı`}
                className="w-36 h-36 rounded-2xl object-cover shrink-0"
                style={{
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 20px 40px rgba(0,0,0,0.4)",
                }}
              />
            ) : (
              <div
                className="w-36 h-36 rounded-2xl flex items-center justify-center text-white text-4xl font-black shrink-0 select-none"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                  boxShadow: "0 0 0 1px rgba(255,255,255,0.1), 0 0 40px rgba(124,58,237,0.3)",
                }}
                aria-label={`${profile.fullName} baş harfleri`}
              >
                {initials}
              </div>
            )}

            {/* Text */}
            <div className="text-center md:text-left">
              {/* Available badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                Müsait
              </div>

              <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold text-white mb-3 leading-tight">
                {hero?.title ?? profile.fullName}
              </h1>
              <p
                className="text-xl font-semibold mb-4"
                style={{
                  background: "linear-gradient(135deg, #a78bfa, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {profile.title}
              </p>
              {(hero?.subtitle ?? profile.summary) && (
                <p className="text-slate-400 text-lg max-w-xl leading-relaxed mb-6">
                  {hero?.subtitle ?? profile.summary}
                </p>
              )}

              {/* Location */}
              {profile.contact?.location && (
                <div className="flex items-center gap-1.5 text-slate-500 text-sm mb-6 justify-center md:justify-start">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {profile.contact.location}
                </div>
              )}

              {/* Contact links */}
              {profile.contact && (
                <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                  {profile.contact.linkedin && (
                    <a
                      href={profile.contact.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-200 hover:scale-[1.04]"
                      style={{
                        background: "rgba(10,102,194,0.15)",
                        border: "1px solid rgba(10,102,194,0.3)",
                        color: "#60a5fa",
                      }}
                      aria-label="LinkedIn profilini ziyaret et"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                  {profile.contact.github && (
                    <a
                      href={profile.contact.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-slate-300 hover:text-white transition-all duration-200 hover:scale-[1.04]"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(255,255,255,0.12)",
                      }}
                      aria-label="GitHub profilini ziyaret et"
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                      </svg>
                      GitHub
                    </a>
                  )}
                  {profile.contact.email && (
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm transition-all duration-200 hover:scale-[1.04]"
                      style={{
                        background: "rgba(124,58,237,0.12)",
                        border: "1px solid rgba(124,58,237,0.25)",
                        color: "#c4b5fd",
                      }}
                      aria-label={`${profile.contact.email} adresine e-posta gönder`}
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      E-posta
                    </a>
                  )}
                  {profile.contact.website && (
                    <a
                      href={profile.contact.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 rounded-full text-sm text-cyan-300 transition-all duration-200 hover:scale-[1.04]"
                      style={{
                        background: "rgba(6,182,212,0.1)",
                        border: "1px solid rgba(6,182,212,0.2)",
                      }}
                      aria-label="Kişisel web sitesini ziyaret et"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                      Web Sitesi
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      {(about ?? profile.summary) && (
        <section id="hakkimda" className="py-20 px-6" aria-labelledby="about-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading id="about-heading" label="Hakkımda" gradient="linear-gradient(135deg,#a78bfa,#06b6d4)" />
            <div
              className="rounded-2xl p-8 border border-white/8 relative overflow-hidden"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              <div
                className="absolute top-0 left-0 w-1 h-full"
                style={{ background: "linear-gradient(to bottom, #7c3aed, #06b6d4)" }}
                aria-hidden="true"
              />
              <p className="text-slate-300 leading-relaxed text-lg pl-4">
                {about ?? profile.summary}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Experience */}
      {profile.experiences?.length > 0 && (
        <section id="deneyim" className="py-20 px-6" aria-labelledby="exp-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading id="exp-heading" label="Deneyim" gradient="linear-gradient(135deg,#7c3aed,#a78bfa)" />
            <div className="space-y-4">
              {profile.experiences.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-7 border border-white/8 hover:border-purple-500/20 transition-all duration-300 group"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div className="flex items-start justify-between gap-4 mb-3 flex-wrap">
                    <div>
                      <h3 className="text-white font-bold text-xl mb-1 group-hover:text-purple-200 transition-colors">
                        {exp.position}
                      </h3>
                      <p className="text-purple-300 font-medium">{exp.company}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1">
                      <span
                        className="text-xs px-3 py-1 rounded-full font-medium"
                        style={{
                          background: "rgba(124,58,237,0.12)",
                          border: "1px solid rgba(124,58,237,0.2)",
                          color: "#c4b5fd",
                        }}
                      >
                        {exp.startDate} — {exp.current ? "Günümüz" : exp.endDate}
                      </span>
                      {exp.current && (
                        <span className="flex items-center gap-1 text-xs text-emerald-400">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
                          Aktif
                        </span>
                      )}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-slate-400 leading-relaxed mb-4">{exp.description}</p>
                  )}
                  {exp.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-2" aria-label="Kullanılan teknolojiler">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg text-xs"
                          style={{
                            background: "rgba(124,58,237,0.1)",
                            border: "1px solid rgba(124,58,237,0.18)",
                            color: "#c4b5fd",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills */}
      {(profile.skills?.length > 0 || skillGroups) && (
        <section id="beceriler" className="py-20 px-6" aria-labelledby="skills-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading id="skills-heading" label="Beceriler" gradient="linear-gradient(135deg,#6366f1,#06b6d4)" />
            {skillGroups ? (
              <div className="grid md:grid-cols-2 gap-4">
                {Object.entries(skillGroups).map(([group, skills]) => (
                  <div
                    key={group}
                    className="rounded-2xl p-6 border border-white/8"
                    style={{ background: "rgba(255,255,255,0.03)" }}
                  >
                    <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">{group}</h3>
                    <div className="flex flex-wrap gap-2" role="list" aria-label={`${group} becerileri`}>
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          role="listitem"
                          className="px-3 py-1.5 rounded-xl text-sm text-white"
                          style={{
                            background: "rgba(99,102,241,0.1)",
                            border: "1px solid rgba(99,102,241,0.2)",
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2.5" role="list" aria-label="Beceriler">
                {profile.skills.map((skill) => (
                  <span
                    key={skill}
                    role="listitem"
                    className="px-4 py-2 rounded-xl text-sm text-white hover:scale-[1.04] transition-transform duration-200 cursor-default"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.1)",
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Projects */}
      {profile.projects?.length > 0 && (
        <section id="projeler" className="py-20 px-6" aria-labelledby="projects-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading id="projects-heading" label="Projeler" gradient="linear-gradient(135deg,#a78bfa,#06b6d4)" />
            <div className="grid md:grid-cols-2 gap-5">
              {profile.projects.map((proj, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 border border-white/8 hover:border-cyan-500/20 transition-all duration-300 group flex flex-col"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  {/* Gradient top line */}
                  <div
                    className="h-px w-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: "linear-gradient(90deg, #7c3aed, #06b6d4)" }}
                    aria-hidden="true"
                  />
                  <h3 className="text-white font-bold text-lg mb-2">{proj.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {proj.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-xs"
                          style={{
                            background: "rgba(6,182,212,0.1)",
                            border: "1px solid rgba(6,182,212,0.15)",
                            color: "#67e8f9",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4 mt-auto">
                    {proj.url && (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-purple-400 hover:text-purple-300 transition-colors font-medium"
                        aria-label={`${proj.name} canlı demo`}
                      >
                        Demo
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    {proj.github && (
                      <a
                        href={proj.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors font-medium"
                        aria-label={`${proj.name} GitHub kodu`}
                      >
                        GitHub
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education */}
      {profile.educations?.length > 0 && (
        <section className="py-20 px-6" aria-labelledby="edu-heading">
          <div className="max-w-5xl mx-auto">
            <SectionHeading id="edu-heading" label="Eğitim" gradient="linear-gradient(135deg,#a78bfa,#7c3aed)" />
            <div className="space-y-3">
              {profile.educations.map((edu, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 border border-white/8 flex items-start justify-between gap-4 flex-wrap"
                  style={{ background: "rgba(255,255,255,0.03)" }}
                >
                  <div>
                    <h3 className="text-white font-semibold text-lg">{edu.school}</h3>
                    <p className="text-purple-300 text-sm mt-0.5">
                      {edu.degree}{edu.field ? ` · ${edu.field}` : ""}
                    </p>
                  </div>
                  <span
                    className="text-xs px-3 py-1 rounded-full"
                    style={{
                      background: "rgba(124,58,237,0.1)",
                      border: "1px solid rgba(124,58,237,0.2)",
                      color: "#c4b5fd",
                    }}
                  >
                    {edu.startDate} — {edu.current ? "Günümüz" : edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Contact CTA */}
      <section id="iletisim" className="py-24 px-6 relative overflow-hidden" aria-labelledby="contact-heading">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.1), transparent 70%)", filter: "blur(60px)" }}
          aria-hidden="true"
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <h2
            id="contact-heading"
            className="text-3xl md:text-4xl font-bold text-white mb-3"
          >
            Birlikte çalışalım
          </h2>
          <p className="text-slate-400 mb-8 text-lg">
            Yeni fırsatlar ve projeler için açığım. Benimle iletişime geçmekten çekinme.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            {profile.contact?.email && (
              <a
                href={`mailto:${profile.contact.email}`}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold transition-all duration-200 hover:scale-[1.04]"
                style={{
                  background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                  boxShadow: "0 0 30px rgba(124,58,237,0.35)",
                }}
                aria-label={`${profile.contact.email} adresine e-posta gönder`}
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                E-posta Gönder
              </a>
            )}
            {profile.contact?.linkedin && (
              <a
                href={profile.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-semibold transition-all duration-200 hover:scale-[1.04]"
                style={{
                  background: "rgba(10,102,194,0.15)",
                  border: "1px solid rgba(10,102,194,0.3)",
                  color: "#60a5fa",
                }}
                aria-label="LinkedIn profilini ziyaret et"
              >
                LinkedIn
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        className="py-6 px-6 border-t border-white/5 text-center"
        role="contentinfo"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        <a
          href="https://cvhazirla.app"
          className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors"
          aria-label="cvhazırla ile oluşturuldu"
        >
          <div className="w-4 h-4 rounded bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center" aria-hidden="true">
            <span className="text-white text-[7px] font-bold">CV</span>
          </div>
          cvhazırla ile oluşturuldu
        </a>
      </footer>
    </div>
  );
}

function SectionHeading({
  id,
  label,
  gradient,
}: {
  id: string;
  label: string;
  gradient: string;
}) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <h2 id={id} className="text-2xl md:text-3xl font-bold text-white">
        {label}
      </h2>
      <div className="flex-1 h-px" style={{ background: gradient, opacity: 0.2 }} aria-hidden="true" />
    </div>
  );
}
