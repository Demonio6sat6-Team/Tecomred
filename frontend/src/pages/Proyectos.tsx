import { Building2, Server, Shield, Wifi } from 'lucide-react';
import type { Project } from '../context/AdminContext';
import { useAdmin } from '../context/AdminContext';

const iconByType = {
  building: Building2,
  wifi: Wifi,
  server: Server,
  shield: Shield,
} satisfies Record<Project['icon'], typeof Building2>;

export default function Proyectos() {
  const { settings } = useAdmin();
  const proyectos = settings.projects ?? [];

  return (
    <main className="min-h-screen">
      <section className="relative overflow-hidden px-4 py-24 text-center">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-1/4 -top-32 h-[500px] w-[500px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #47bfff, transparent 70%)' }} />
          <div className="absolute -bottom-20 left-1/4 h-[400px] w-[400px] rounded-full opacity-15"
            style={{ background: 'radial-gradient(circle, #863bff, transparent 70%)' }} />
        </div>
        <div className="relative mx-auto max-w-3xl">
          <span className="mb-4 inline-block rounded-full border border-violet-200 bg-violet-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-violet-700">
            {settings.projectsBadge || 'Portafolio'}
          </span>
          <h1 className="mb-6 text-4xl font-extrabold text-slate-900 sm:text-5xl">
            {settings.projectsTitle || 'Proyectos que hablan por'}{' '}
            <span className="gradient-text">{settings.projectsTitleHighlight || 'nuestra experiencia'}</span>
          </h1>
          <p className="text-lg leading-relaxed text-slate-600">
            {settings.projectsDescription || 'Hemos ejecutado proyectos de redes y tecnología para empresas, instituciones públicas y comunidades en todo el Perú. Cada proyecto es un testimonio de nuestro compromiso con la calidad.'}
          </p>
        </div>
      </section>

      <section className="px-4 py-12">
        {proyectos.length > 0 ? (
          <div className="mx-auto grid max-w-6xl gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {proyectos.map(({ icon, title, description, tags, year }, index) => {
              const Icon = iconByType[icon];
              return (
                <article key={`${title}-${index}`} className="card-hover flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                  <div className="flex items-start justify-between">
                    <div className="gradient-brand flex h-11 w-11 shrink-0 items-center justify-center rounded-xl shadow-md shadow-violet-500/20">
                      <Icon className="h-5 w-5 text-white" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{year}</span>
                  </div>
                  <div>
                    <h2 className="mb-2 text-base font-bold text-slate-900">{title}</h2>
                    <p className="text-sm leading-relaxed text-slate-600">{description}</p>
                  </div>
                  <div className="mt-auto flex flex-wrap gap-2">
                    {tags.map(tag => <span key={tag} className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 text-xs font-medium text-violet-700">{tag}</span>)}
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="mx-auto max-w-6xl py-10 text-center text-slate-500">Pronto compartiremos nuestros proyectos.</p>
        )}
      </section>

      <section className="px-4 py-20 text-center">
        <div className="mx-auto max-w-2xl rounded-3xl border border-slate-200 bg-white p-10 shadow-sm">
          <h2 className="mb-3 text-2xl font-extrabold text-slate-900">{settings.projectsCtaTitle || '¿Tienes un proyecto en mente?'}</h2>
          <p className="mb-6 text-slate-600">{settings.projectsCtaDescription || 'Cuéntanos tu necesidad y te preparamos una solución a medida.'}</p>
          <a href="/contacto" className="gradient-brand inline-block rounded-xl px-8 py-3 font-bold text-white shadow-md shadow-violet-500/20 transition-opacity hover:opacity-90">
            {settings.projectsCtaButton || 'Contáctanos'}
          </a>
        </div>
      </section>
    </main>
  );
}
