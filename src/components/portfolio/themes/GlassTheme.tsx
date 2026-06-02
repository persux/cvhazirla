import type { ProfileData } from "@/lib/validators/profile";
import { getPublicUrl } from "@/lib/storage";

interface ThemeProps {
  profile: ProfileData;
  aiContent: Record<string, unknown>;
  portfolio: { title: string; subdomain: string | null };
}

export function GlassTheme({ profile, aiContent }: ThemeProps) {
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
    <div
      className="min-h-screen text-white font-sans"
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #0f172a 100%)",
      }}
    >
      {/* Subtle grid overlay */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
        aria-hidden="true"
      />

      {/* Floating orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-40 w-[600px] h-[600px] rounded-full opacity-15"
          style={{ background: "radial-gradient(circle, #4f46e5, transparent 70%)", filter: "blur(100px)" }} />
        <div className="absolute bottom-1/4 -right-40 w-[500px] h-[500px] rounded-full opacity-10"
          style={{ background: "radial-gradient(circle, #0ea5e9, transparent 70%)", filter: "blur(100px)" }} />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-16 space-y-8">

        {/* Hero card */}
        <header
          className="rounded-3xl p-10 text-center relative overflow-hidden border"
          style={{
            background: "rgba(255,255,255,0.05)",
            borderColor: "rgba(99,102,241,0.2)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 0 0 1px rgba(99,102,241,0.1), 0 20px 40px rgba(0,0,0,0.3)",
          }}
          role="banner"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/8 to-blue-600/5" aria-hidden="true" />
          <div className="relative z-10">
            {photoUrl ? (
              <img
                src={photoUrl}
                alt={`${profile.fullName} profil fotoğrafı`}
                className="w-28 h-28 rounded-2xl object-cover mx-auto mb-5"
                style={{ boxShadow: "0 0 0 3px rgba(99,102,241,0.3), 0 8px 24px rgba(0,0,0,0.3)" }}
              />
            ) : (
              <div
                className="w-28 h-28 rounded-2xl flex items-center justify-center text-3xl font-black mx-auto mb-5 select-none"
                style={{
                  background: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
                  boxShadow: "0 0 30px rgba(79,70,229,0.4)",
                }}
                aria-label={`${profile.fullName} baş harfleri`}
              >
                {initials}
              </div>
            )}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-3 text-xs"
              style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc" }}>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" aria-hidden="true" />
              Müsait
            </div>
            <h1 className="text-4xl font-bold mb-2">{profile.fullName}</h1>
            <p className="text-xl font-medium mb-3" style={{ color: "#93c5fd" }}>{profile.title}</p>
            {profile.contact?.location && (
              <p className="text-slate-400 mb-4 text-sm">{profile.contact.location}</p>
            )}
            {(about ?? profile.summary) && (
              <p className="text-slate-400 max-w-lg mx-auto leading-relaxed text-sm">
                {about ?? profile.summary}
              </p>
            )}
            {/* Social links */}
            <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
              {profile.contact?.email && (
                <a
                  href={`mailto:${profile.contact.email}`}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm transition-all hover:scale-[1.04]"
                  style={{ background: "rgba(99,102,241,0.15)", border: "1px solid rgba(99,102,241,0.25)", color: "#a5b4fc" }}
                  aria-label={`E-posta: ${profile.contact.email}`}
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  E-posta
                </a>
              )}
              {profile.contact?.linkedin && (
                <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full text-sm transition-all hover:scale-[1.04]"
                  style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.2)", color: "#7dd3fc" }}
                  aria-label="LinkedIn">LinkedIn</a>
              )}
              {profile.contact?.github && (
                <a href={profile.contact.github} target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full text-sm transition-all hover:scale-[1.04]"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#cbd5e1" }}
                  aria-label="GitHub">GitHub</a>
              )}
            </div>
          </div>
        </header>

        {/* Experience */}
        {profile.experiences?.length > 0 && (
          <section aria-labelledby="glass-exp">
            <GlassHeading id="glass-exp" text="Deneyim" />
            <div className="space-y-3">
              {profile.experiences.map((exp, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6 border hover:border-indigo-500/30 transition-all duration-300"
                  style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(99,102,241,0.12)", backdropFilter: "blur(10px)" }}
                >
                  <div className="flex justify-between items-start gap-4 flex-wrap mb-2">
                    <div>
                      <h3 className="font-bold text-lg">{exp.position}</h3>
                      <p style={{ color: "#93c5fd" }}>{exp.company}</p>
                    </div>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)", color: "#a5b4fc" }}
                    >
                      {exp.startDate} — {exp.current ? "Günümüz" : exp.endDate}
                    </span>
                  </div>
                  {exp.description && <p className="text-slate-400 text-sm leading-relaxed mb-3">{exp.description}</p>}
                  {exp.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded-md"
                          style={{ background: "rgba(14,165,233,0.1)", border: "1px solid rgba(14,165,233,0.15)", color: "#7dd3fc" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {(profile.skills?.length > 0 || skillGroups) && (
          <section aria-labelledby="glass-skills">
            <GlassHeading id="glass-skills" text="Beceriler" />
            {skillGroups ? (
              <div className="grid md:grid-cols-2 gap-3">
                {Object.entries(skillGroups).map(([group, skills]) => (
                  <div key={group} className="rounded-2xl p-5 border"
                    style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(99,102,241,0.1)" }}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: "#93c5fd" }}>{group}</h3>
                    <div className="flex flex-wrap gap-2" role="list">
                      {skills.map((skill) => (
                        <span key={skill} role="listitem" className="px-3 py-1.5 rounded-xl text-sm"
                          style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.18)", color: "#c7d2fe" }}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2" role="list">
                {profile.skills.map((skill) => (
                  <span key={skill} role="listitem" className="px-4 py-2 rounded-xl text-sm transition-all hover:scale-[1.03]"
                    style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}>
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Projects */}
        {profile.projects?.length > 0 && (
          <section aria-labelledby="glass-projects">
            <GlassHeading id="glass-projects" text="Projeler" />
            <div className="grid md:grid-cols-2 gap-4">
              {profile.projects.map((proj, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-5 border flex flex-col hover:border-blue-500/25 transition-all duration-300"
                  style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(99,102,241,0.1)", backdropFilter: "blur(10px)" }}
                >
                  <h3 className="font-bold mb-2">{proj.name}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-3 flex-1">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-xs px-2 py-0.5 rounded"
                          style={{ background: "rgba(14,165,233,0.08)", border: "1px solid rgba(14,165,233,0.12)", color: "#7dd3fc" }}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-4 mt-auto">
                    {proj.url && (
                      <a href={proj.url} target="_blank" rel="noopener noreferrer"
                        className="text-xs font-medium transition-colors" style={{ color: "#93c5fd" }}
                        aria-label={`${proj.name} demo`}>
                        Demo →
                      </a>
                    )}
                    {proj.github && (
                      <a href={proj.github} target="_blank" rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-white transition-colors"
                        aria-label={`${proj.name} GitHub`}>
                        GitHub →
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {profile.educations?.length > 0 && (
          <section aria-labelledby="glass-edu">
            <GlassHeading id="glass-edu" text="Eğitim" />
            <div className="space-y-3">
              {profile.educations.map((edu, i) => (
                <div key={i} className="rounded-2xl p-5 border flex items-start justify-between gap-4 flex-wrap"
                  style={{ background: "rgba(255,255,255,0.03)", borderColor: "rgba(99,102,241,0.1)" }}>
                  <div>
                    <h3 className="font-semibold">{edu.school}</h3>
                    <p className="text-sm" style={{ color: "#93c5fd" }}>{edu.degree}{edu.field ? ` · ${edu.field}` : ""}</p>
                  </div>
                  <span className="text-xs text-slate-500">{edu.startDate} — {edu.current ? "Günümüz" : edu.endDate}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {profile.contact?.email && (
          <section
            className="rounded-3xl p-10 text-center border"
            style={{ background: "rgba(255,255,255,0.04)", borderColor: "rgba(99,102,241,0.15)", backdropFilter: "blur(20px)" }}
            aria-labelledby="glass-contact"
          >
            <h2 id="glass-contact" className="text-2xl font-bold mb-2">İletişime Geçelim</h2>
            <p className="text-slate-400 text-sm mb-6">Yeni projeler ve fırsatlar için hazırım.</p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold transition-all hover:scale-[1.04]"
              style={{
                background: "linear-gradient(135deg, #4f46e5, #0ea5e9)",
                boxShadow: "0 0 20px rgba(79,70,229,0.3)",
              }}
              aria-label={`${profile.contact.email} adresine e-posta gönder`}
            >
              E-posta Gönder
            </a>
          </section>
        )}

        <footer className="text-center py-4" role="contentinfo">
          <a href="https://cvhazirla.app"
            className="inline-flex items-center gap-1.5 text-xs text-slate-600 hover:text-slate-400 transition-colors"
            aria-label="cvhazırla ile oluşturuldu">
            <div className="w-4 h-4 rounded bg-gradient-to-br from-indigo-600 to-blue-500 flex items-center justify-center" aria-hidden="true">
              <span className="text-white text-[7px] font-bold">CV</span>
            </div>
            cvhazırla ile oluşturuldu
          </a>
        </footer>
      </div>
    </div>
  );
}

function GlassHeading({ id, text }: { id: string; text: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-1 h-5 rounded-full" style={{ background: "linear-gradient(to bottom, #4f46e5, #0ea5e9)" }} aria-hidden="true" />
      <h2 id={id} className="text-lg font-bold" style={{ color: "#e2e8f0" }}>{text}</h2>
    </div>
  );
}
