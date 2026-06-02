import type { ProfileData } from "@/lib/validators/profile";
import { getPublicUrl } from "@/lib/storage";

interface ThemeProps {
  profile: ProfileData;
  aiContent: Record<string, unknown>;
  portfolio: { title: string; subdomain: string | null };
}

export function MinimalTheme({ profile, aiContent }: ThemeProps) {
  const about = aiContent?.about as string | undefined;
  const photoUrl = profile.photoKey ? getPublicUrl(profile.photoKey) : null;

  const initials = profile.fullName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="min-h-screen bg-[#fafaf9] text-gray-900 font-sans">
      {/* Nav */}
      <nav
        className="sticky top-0 z-50 bg-white/90 backdrop-blur-sm border-b border-gray-100 px-6 py-4"
        role="navigation"
        aria-label="Portföy navigasyon"
      >
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <span className="font-bold text-gray-900">{profile.fullName}</span>
          <div className="hidden md:flex items-center gap-6 text-sm text-gray-500">
            {[
              { href: "#ozet", label: "Özet" },
              { href: "#deneyim", label: "Deneyim" },
              { href: "#projeler", label: "Projeler" },
            ].map((item) => (
              <a key={item.href} href={item.href} className="hover:text-gray-900 transition-colors">
                {item.label}
              </a>
            ))}
            {profile.contact?.email && (
              <a
                href={`mailto:${profile.contact.email}`}
                className="px-4 py-1.5 rounded-full bg-gray-900 text-white text-sm hover:bg-gray-700 transition-colors"
                aria-label="İletişime geç"
              >
                İletişim
              </a>
            )}
          </div>
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-16 space-y-16">
        {/* Header */}
        <header className="flex items-start gap-6" role="banner">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={`${profile.fullName} profil fotoğrafı`}
              className="w-20 h-20 rounded-full object-cover shrink-0 ring-4 ring-gray-100"
            />
          ) : (
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0 select-none"
              style={{ background: "linear-gradient(135deg, #1e293b, #334155)" }}
              aria-label={`${profile.fullName} baş harfleri`}
            >
              {initials}
            </div>
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{profile.fullName}</h1>
            <p className="text-gray-500 mt-1 text-lg">{profile.title}</p>
            <div className="flex flex-wrap items-center gap-3 mt-3">
              {profile.contact?.location && (
                <span className="flex items-center gap-1 text-sm text-gray-400">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {profile.contact.location}
                </span>
              )}
              {profile.contact?.email && (
                <a href={`mailto:${profile.contact.email}`} className="text-sm text-blue-600 hover:underline" aria-label={`${profile.contact.email} adresine e-posta gönder`}>
                  {profile.contact.email}
                </a>
              )}
              {profile.contact?.linkedin && (
                <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-600 hover:underline" aria-label="LinkedIn">
                  LinkedIn
                </a>
              )}
              {profile.contact?.github && (
                <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="text-sm text-gray-500 hover:text-gray-900 transition-colors" aria-label="GitHub">
                  GitHub
                </a>
              )}
            </div>
          </div>
        </header>

        {/* Summary */}
        {(about ?? profile.summary) && (
          <section id="ozet" aria-labelledby="summary-heading">
            <MinimalLabel id="summary-heading" text="Özet" />
            <p className="text-gray-600 leading-relaxed text-base">{about ?? profile.summary}</p>
          </section>
        )}

        {/* Experience */}
        {profile.experiences?.length > 0 && (
          <section id="deneyim" aria-labelledby="exp-heading">
            <MinimalLabel id="exp-heading" text="Deneyim" />
            <div className="space-y-8">
              {profile.experiences.map((exp, i) => (
                <div key={i} className="grid grid-cols-[1fr_auto] gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.position}</h3>
                    <p className="text-gray-500 text-sm mt-0.5">{exp.company}</p>
                    {exp.description && (
                      <p className="text-gray-600 text-sm mt-2 leading-relaxed">{exp.description}</p>
                    )}
                    {exp.technologies?.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {exp.technologies.map((t) => (
                          <span key={t} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  <span className="text-gray-400 text-sm shrink-0 text-right leading-tight">
                    {exp.startDate}<br />
                    <span className="text-gray-300">—</span><br />
                    {exp.current ? <span className="text-emerald-500 font-medium">Günümüz</span> : exp.endDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {profile.skills?.length > 0 && (
          <section aria-labelledby="skills-heading">
            <MinimalLabel id="skills-heading" text="Beceriler" />
            <div className="flex flex-wrap gap-2" role="list">
              {profile.skills.map((skill) => (
                <span
                  key={skill}
                  role="listitem"
                  className="text-sm bg-gray-100 text-gray-700 px-3 py-1 rounded-full border border-gray-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>
        )}

        {/* Projects */}
        {profile.projects?.length > 0 && (
          <section id="projeler" aria-labelledby="projects-heading">
            <MinimalLabel id="projects-heading" text="Projeler" />
            <div className="space-y-5">
              {profile.projects.map((proj, i) => (
                <div key={i} className="border border-gray-100 rounded-xl p-5 hover:border-gray-200 transition-colors">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                    <div className="flex gap-3 shrink-0">
                      {proj.url && (
                        <a href={proj.url} target="_blank" rel="noopener noreferrer" className="text-xs text-blue-600 hover:underline" aria-label={`${proj.name} demo`}>
                          Demo →
                        </a>
                      )}
                      {proj.github && (
                        <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-xs text-gray-400 hover:text-gray-700" aria-label={`${proj.name} GitHub`}>
                          GitHub →
                        </a>
                      )}
                    </div>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{proj.description}</p>
                  {proj.technologies?.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-xs bg-gray-50 border border-gray-200 text-gray-500 px-2 py-0.5 rounded">{t}</span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {profile.educations?.length > 0 && (
          <section aria-labelledby="edu-heading">
            <MinimalLabel id="edu-heading" text="Eğitim" />
            <div className="space-y-4">
              {profile.educations.map((edu, i) => (
                <div key={i} className="flex justify-between items-start gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">{edu.school}</h3>
                    <p className="text-gray-500 text-sm">{edu.degree}{edu.field ? ` · ${edu.field}` : ""}</p>
                  </div>
                  <span className="text-gray-400 text-sm shrink-0">
                    {edu.startDate} — {edu.current ? "Günümüz" : edu.endDate}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Contact */}
        {profile.contact?.email && (
          <section aria-labelledby="contact-heading" className="py-8 text-center border-t border-gray-100">
            <h2 id="contact-heading" className="text-lg font-bold text-gray-900 mb-2">İletişime Geç</h2>
            <p className="text-gray-500 text-sm mb-5">Yeni fırsatlar için her zaman açığım.</p>
            <a
              href={`mailto:${profile.contact.email}`}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-gray-900 text-white font-medium hover:bg-gray-700 transition-colors text-sm"
              aria-label={`${profile.contact.email} adresine e-posta gönder`}
            >
              E-posta Gönder
            </a>
          </section>
        )}
      </div>

      <footer className="py-6 border-t border-gray-100 text-center" role="contentinfo">
        <a href="https://cvhazirla.app" className="text-xs text-gray-300 hover:text-gray-500 transition-colors" aria-label="cvhazırla ile oluşturuldu">
          cvhazırla ile oluşturuldu
        </a>
      </footer>
    </div>
  );
}

function MinimalLabel({ id, text }: { id: string; text: string }) {
  return (
    <h2
      id={id}
      className="text-xs font-bold uppercase tracking-[0.15em] text-gray-400 mb-5 flex items-center gap-3"
    >
      {text}
      <span className="flex-1 h-px bg-gray-100" aria-hidden="true" />
    </h2>
  );
}
