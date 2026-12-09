import { useEffect, useRef, useState } from 'react';
import { Check, ExternalLink, Loader2, Plus, Save, Trash2, Users } from 'lucide-react';
import { useAdmin, type AboutPerson, type StoreSettings } from '../../context/AdminContext';
import { adminAlert } from '../../utils/adminAlerts';
import { ContentTabs, PageHeader } from '../../components/admin/AdminUI';

type AboutCopyKey = keyof Pick<StoreSettings,
  | 'aboutBadge' | 'aboutExploreButton' | 'aboutContactButton' | 'aboutTitleMain' | 'aboutTitleHighlight'
  | 'aboutDescription' | 'aboutHighlight1' | 'aboutHighlight2' | 'aboutHeroCard1Title'
  | 'aboutHeroCard1Description' | 'aboutHeroCard2Title' | 'aboutHeroCard2Description'
  | 'aboutNetworkLabel' | 'aboutProductImageTitle' | 'aboutImage1' | 'aboutImage2' | 'aboutPurposeEyebrow' | 'aboutPurposeTitle'
  | 'aboutPurposeDescription' | 'aboutMissionTitle' | 'aboutVisionTitle' | 'aboutTeamEyebrow'
  | 'aboutTeamTitle' | 'aboutTeamDescription' | 'aboutCtaEyebrow' | 'aboutCtaTitle' | 'aboutCtaButton'
>;

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="admin-card space-y-4 p-5 sm:p-6">
      <div className="border-b border-slate-100 pb-3">
        <h3 className="text-base font-bold text-slate-900">{title}</h3>
        {description && <p className="mt-1 text-xs text-slate-500">{description}</p>}
      </div>
      {children}
    </section>
  );
}

export default function AdminAbout() {
  const { settings, saveSettings, isSavingSettings } = useAdmin();
  const [copy, setCopy] = useState({
    aboutBadge: settings.aboutBadge,
    aboutTitleMain: settings.aboutTitleMain,
    aboutTitleHighlight: settings.aboutTitleHighlight,
    aboutDescription: settings.aboutDescription,
    aboutExploreButton: settings.aboutExploreButton,
    aboutContactButton: settings.aboutContactButton,
    aboutHighlight1: settings.aboutHighlight1,
    aboutHighlight2: settings.aboutHighlight2,
    aboutNetworkLabel: settings.aboutNetworkLabel,
    aboutImage1: settings.aboutImage1,
    aboutHeroCard1Title: settings.aboutHeroCard1Title,
    aboutHeroCard1Description: settings.aboutHeroCard1Description,
    aboutHeroCard2Title: settings.aboutHeroCard2Title,
    aboutHeroCard2Description: settings.aboutHeroCard2Description,
    aboutProductImageTitle: settings.aboutProductImageTitle,
    aboutImage2: settings.aboutImage2,
    aboutPurposeEyebrow: settings.aboutPurposeEyebrow,
    aboutPurposeTitle: settings.aboutPurposeTitle,
    aboutPurposeDescription: settings.aboutPurposeDescription,
    aboutMissionTitle: settings.aboutMissionTitle,
    aboutVisionTitle: settings.aboutVisionTitle,
    aboutTeamEyebrow: settings.aboutTeamEyebrow,
    aboutTeamTitle: settings.aboutTeamTitle,
    aboutTeamDescription: settings.aboutTeamDescription,
    aboutCtaEyebrow: settings.aboutCtaEyebrow,
    aboutCtaTitle: settings.aboutCtaTitle,
    aboutCtaButton: settings.aboutCtaButton,
  });
  const [mission, setMission] = useState(settings.aboutMission);
  const [vision, setVision] = useState(settings.aboutVision);
  const [team, setTeam] = useState<AboutPerson[]>(settings.aboutTeam ?? []);
  const [saved, setSaved] = useState(false);
  const dirtyRef = useRef(false);

  const currentDraft = JSON.stringify({ copy, mission, vision, team });
  const savedDraft = JSON.stringify({
    copy: {
      aboutBadge: settings.aboutBadge,
      aboutTitleMain: settings.aboutTitleMain,
      aboutTitleHighlight: settings.aboutTitleHighlight,
      aboutDescription: settings.aboutDescription,
      aboutExploreButton: settings.aboutExploreButton,
      aboutContactButton: settings.aboutContactButton,
      aboutHighlight1: settings.aboutHighlight1,
      aboutHighlight2: settings.aboutHighlight2,
      aboutNetworkLabel: settings.aboutNetworkLabel,
      aboutImage1: settings.aboutImage1,
      aboutHeroCard1Title: settings.aboutHeroCard1Title,
      aboutHeroCard1Description: settings.aboutHeroCard1Description,
      aboutHeroCard2Title: settings.aboutHeroCard2Title,
      aboutHeroCard2Description: settings.aboutHeroCard2Description,
      aboutProductImageTitle: settings.aboutProductImageTitle,
      aboutImage2: settings.aboutImage2,
      aboutPurposeEyebrow: settings.aboutPurposeEyebrow,
      aboutPurposeTitle: settings.aboutPurposeTitle,
      aboutPurposeDescription: settings.aboutPurposeDescription,
      aboutMissionTitle: settings.aboutMissionTitle,
      aboutVisionTitle: settings.aboutVisionTitle,
      aboutTeamEyebrow: settings.aboutTeamEyebrow,
      aboutTeamTitle: settings.aboutTeamTitle,
      aboutTeamDescription: settings.aboutTeamDescription,
      aboutCtaEyebrow: settings.aboutCtaEyebrow,
      aboutCtaTitle: settings.aboutCtaTitle,
      aboutCtaButton: settings.aboutCtaButton,
    },
    mission: settings.aboutMission,
    vision: settings.aboutVision,
    team: settings.aboutTeam ?? [],
  });
  const dirty = currentDraft !== savedDraft;

  useEffect(() => { dirtyRef.current = dirty; }, [dirty]);
  useEffect(() => {
    if (dirtyRef.current) return;
    setCopy({
      aboutBadge: settings.aboutBadge,
      aboutTitleMain: settings.aboutTitleMain,
      aboutTitleHighlight: settings.aboutTitleHighlight,
      aboutDescription: settings.aboutDescription,
      aboutExploreButton: settings.aboutExploreButton,
      aboutContactButton: settings.aboutContactButton,
      aboutHighlight1: settings.aboutHighlight1,
      aboutHighlight2: settings.aboutHighlight2,
      aboutNetworkLabel: settings.aboutNetworkLabel,
      aboutImage1: settings.aboutImage1,
      aboutHeroCard1Title: settings.aboutHeroCard1Title,
      aboutHeroCard1Description: settings.aboutHeroCard1Description,
      aboutHeroCard2Title: settings.aboutHeroCard2Title,
      aboutHeroCard2Description: settings.aboutHeroCard2Description,
      aboutProductImageTitle: settings.aboutProductImageTitle,
      aboutImage2: settings.aboutImage2,
      aboutPurposeEyebrow: settings.aboutPurposeEyebrow,
      aboutPurposeTitle: settings.aboutPurposeTitle,
      aboutPurposeDescription: settings.aboutPurposeDescription,
      aboutMissionTitle: settings.aboutMissionTitle,
      aboutVisionTitle: settings.aboutVisionTitle,
      aboutTeamEyebrow: settings.aboutTeamEyebrow,
      aboutTeamTitle: settings.aboutTeamTitle,
      aboutTeamDescription: settings.aboutTeamDescription,
      aboutCtaEyebrow: settings.aboutCtaEyebrow,
      aboutCtaTitle: settings.aboutCtaTitle,
      aboutCtaButton: settings.aboutCtaButton,
    });
    setMission(settings.aboutMission);
    setVision(settings.aboutVision);
    setTeam(settings.aboutTeam ?? []);
  }, [settings]);

  const updateField = (key: AboutCopyKey, value: string) => {
    setCopy(curr => ({ ...curr, [key]: value }));
  };

  const updatePerson = (index: number, field: keyof AboutPerson, value: string) => {
    setTeam(current => current.map((person, i) => i === index ? { ...person, [field]: value } : person));
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const ok = await saveSettings({ ...copy, aboutMission: mission, aboutVision: vision, aboutTeam: team });
    if (ok) {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
      void adminAlert.success('Página Nosotros guardada', 'Los cambios ya se visualizan en la web pública.');
    } else {
      void adminAlert.error('No se pudo guardar el contenido. Revisa la conexión con el servidor.');
    }
  };

  return (
    <form onSubmit={event => void save(event)} className="space-y-6 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Sección Nosotros"
          description="Edita los textos públicos, la misión, la visión y el equipo que aparecen en la página /nosotros."
        />
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/nosotros"
            target="_blank"
            rel="noreferrer"
            className="admin-btn admin-btn-secondary"
            title="Ver cómo se ve en la tienda pública"
          >
            <ExternalLink className="h-4 w-4" /> Ver página
          </a>
          <button
            type="submit"
            disabled={isSavingSettings}
            className={`admin-btn ${saved ? 'bg-emerald-600 text-white' : 'admin-btn-primary'}`}
          >
            {isSavingSettings ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
            {saved ? 'Guardado' : 'Guardar cambios'}
          </button>
        </div>
      </div>

      {/* Tabs para alternar fácilmente entre Nosotros y Proyectos */}
      <ContentTabs active="nosotros" />

      {/* 1. SECCIÓN PRESENTACIÓN / HERO */}
      <Section title="Presentación y Portada" description="Textos principales, botones de acción y tarjetas ilustrativas del hero.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Etiqueta superior (Badge)
            <input value={copy.aboutBadge} maxLength={100} onChange={e => updateField('aboutBadge', e.target.value)} className="admin-input mt-1.5" placeholder="Ej. Conoce SiscomRed" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Título principal (primera parte)
            <input value={copy.aboutTitleMain} maxLength={150} onChange={e => updateField('aboutTitleMain', e.target.value)} className="admin-input mt-1.5" placeholder="Ej. Tecnología que conecta" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Título principal (texto resaltado)
            <input value={copy.aboutTitleHighlight} maxLength={150} onChange={e => updateField('aboutTitleHighlight', e.target.value)} className="admin-input mt-1.5" placeholder="Ej. tus proyectos." />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Texto botón explorar catálogo
            <input value={copy.aboutExploreButton} maxLength={80} onChange={e => updateField('aboutExploreButton', e.target.value)} className="admin-input mt-1.5" placeholder="Explorar catálogo" />
          </label>
          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            Descripción principal
            <textarea value={copy.aboutDescription} maxLength={3000} rows={3} onChange={e => updateField('aboutDescription', e.target.value)} className="admin-input mt-1.5 resize-y" placeholder="Describe a tu empresa y qué solución ofreces..." />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Texto botón de contacto
            <input value={copy.aboutContactButton} maxLength={80} onChange={e => updateField('aboutContactButton', e.target.value)} className="admin-input mt-1.5" placeholder="Hablar con nosotros" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Beneficio destacado 1
            <input value={copy.aboutHighlight1} maxLength={120} onChange={e => updateField('aboutHighlight1', e.target.value)} className="admin-input mt-1.5" placeholder="Equipos para cada necesidad" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Beneficio destacado 2
            <input value={copy.aboutHighlight2} maxLength={120} onChange={e => updateField('aboutHighlight2', e.target.value)} className="admin-input mt-1.5" placeholder="Asesoría personalizada" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Etiqueta tarjeta de conectividad
            <input value={copy.aboutNetworkLabel} maxLength={80} onChange={e => updateField('aboutNetworkLabel', e.target.value)} className="admin-input mt-1.5" placeholder="Conectividad" />
          </label>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <h4 className="text-sm font-bold text-slate-900 mb-3">Tarjetas y fotos del banner</h4>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-xs font-bold text-slate-700">Tarjeta de conectividad (con imagen)</p>
              <label className="block text-xs font-medium text-slate-600">
                Título
                <input value={copy.aboutHeroCard1Title} maxLength={120} onChange={e => updateField('aboutHeroCard1Title', e.target.value)} className="admin-input mt-1" />
              </label>
              <label className="block text-xs font-medium text-slate-600">
                Descripción
                <input value={copy.aboutHeroCard1Description} maxLength={250} onChange={e => updateField('aboutHeroCard1Description', e.target.value)} className="admin-input mt-1" />
              </label>
              <label className="block text-xs font-medium text-slate-600">
                URL o ruta de imagen
                <div className="flex gap-2 items-center mt-1">
                  <input value={copy.aboutImage1} maxLength={1000} onChange={e => updateField('aboutImage1', e.target.value)} className="admin-input flex-1" />
                  {copy.aboutImage1 && <img src={copy.aboutImage1} alt="" className="h-9 w-9 rounded-lg object-cover border border-slate-200 bg-white shrink-0" />}
                </div>
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
              <p className="text-xs font-bold text-slate-700">Tarjeta de respaldo y producto</p>
              <label className="block text-xs font-medium text-slate-600">
                Título tarjeta azul
                <input value={copy.aboutHeroCard2Title} maxLength={120} onChange={e => updateField('aboutHeroCard2Title', e.target.value)} className="admin-input mt-1" />
              </label>
              <label className="block text-xs font-medium text-slate-600">
                Descripción tarjeta azul
                <input value={copy.aboutHeroCard2Description} maxLength={250} onChange={e => updateField('aboutHeroCard2Description', e.target.value)} className="admin-input mt-1" />
              </label>
              <label className="block text-xs font-medium text-slate-600">
                Pie de la foto secundaria
                <input value={copy.aboutProductImageTitle} maxLength={120} onChange={e => updateField('aboutProductImageTitle', e.target.value)} className="admin-input mt-1" />
              </label>
              <label className="block text-xs font-medium text-slate-600">
                URL imagen secundaria
                <div className="flex gap-2 items-center mt-1">
                  <input value={copy.aboutImage2} maxLength={1000} onChange={e => updateField('aboutImage2', e.target.value)} className="admin-input flex-1" />
                  {copy.aboutImage2 && <img src={copy.aboutImage2} alt="" className="h-9 w-9 rounded-lg object-cover border border-slate-200 bg-white shrink-0" />}
                </div>
              </label>
            </div>
          </div>
        </div>
      </Section>

      {/* 2. SECCIÓN PROPÓSITO / MISIÓN Y VISIÓN */}
      <Section title="Propósito, Misión y Visión" description="La razón de ser y las metas de la empresa expuestas al público.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Etiqueta superior (Eyebrow)
            <input value={copy.aboutPurposeEyebrow} maxLength={100} onChange={e => updateField('aboutPurposeEyebrow', e.target.value)} className="admin-input mt-1.5" placeholder="Lo que nos mueve" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Título de la sección
            <input value={copy.aboutPurposeTitle} maxLength={150} onChange={e => updateField('aboutPurposeTitle', e.target.value)} className="admin-input mt-1.5" placeholder="Una mejor experiencia en tecnología" />
          </label>
          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            Descripción de propósito
            <textarea value={copy.aboutPurposeDescription} maxLength={2000} rows={2} onChange={e => updateField('aboutPurposeDescription', e.target.value)} className="admin-input mt-1.5 resize-y" />
          </label>
          <div className="space-y-3 sm:col-span-1 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <label className="block text-sm font-bold text-slate-800">
              Título de Misión
              <input value={copy.aboutMissionTitle} maxLength={120} onChange={e => updateField('aboutMissionTitle', e.target.value)} className="admin-input mt-1.5" placeholder="Nuestra misión" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Texto de Misión
              <textarea value={mission} maxLength={3000} rows={4} onChange={e => setMission(e.target.value)} className="admin-input mt-1.5 resize-y" placeholder="Describe la misión..." />
            </label>
          </div>
          <div className="space-y-3 sm:col-span-1 rounded-xl border border-slate-200 bg-slate-50/50 p-4">
            <label className="block text-sm font-bold text-slate-800">
              Título de Visión
              <input value={copy.aboutVisionTitle} maxLength={120} onChange={e => updateField('aboutVisionTitle', e.target.value)} className="admin-input mt-1.5" placeholder="Nuestra visión" />
            </label>
            <label className="block text-xs font-medium text-slate-600">
              Texto de Visión
              <textarea value={vision} maxLength={3000} rows={4} onChange={e => setVision(e.target.value)} className="admin-input mt-1.5 resize-y" placeholder="Describe la visión..." />
            </label>
          </div>
        </div>
      </Section>

      {/* 3. SECCIÓN EQUIPO */}
      <Section title="Nuestro Equipo" description="Administra las personas y roles que se presentan en la página.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Etiqueta del equipo
            <input value={copy.aboutTeamEyebrow} maxLength={100} onChange={e => updateField('aboutTeamEyebrow', e.target.value)} className="admin-input mt-1.5" placeholder="Personas detrás de SiscomRed" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Título del equipo
            <input value={copy.aboutTeamTitle} maxLength={120} onChange={e => updateField('aboutTeamTitle', e.target.value)} className="admin-input mt-1.5" placeholder="Nuestro equipo" />
          </label>
          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            Descripción del equipo
            <textarea value={copy.aboutTeamDescription} maxLength={2000} rows={2} onChange={e => updateField('aboutTeamDescription', e.target.value)} className="admin-input mt-1.5 resize-y" placeholder="Personas listas para orientarte..." />
          </label>
        </div>

        <div className="border-t border-slate-100 pt-4">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Users className="h-4 w-4 text-violet-600" /> Miembros del equipo ({team.length})
              </h4>
              <p className="mt-0.5 text-xs text-slate-500">Agrega nombre, cargo y avatar de cada colaborador.</p>
            </div>
            <button
              type="button"
              onClick={() => setTeam(curr => [...curr, { name: '', role: '', image: '' }])}
              className="admin-btn admin-btn-primary"
            >
              <Plus className="h-4 w-4" /> Agregar persona
            </button>
          </div>

          <div className="space-y-3">
            {team.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-3 text-center">No hay miembros agregados todavía. Pulsa en "Agregar persona" para sumar el primero.</p>
            ) : (
              team.map((person, index) => (
                <div key={index} className="grid items-end gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 md:grid-cols-[64px_1fr_1fr_1fr_auto]">
                  <div>
                    <label className="mb-1 block text-xs text-slate-500 font-medium">Foto</label>
                    {person.image ? (
                      <img src={person.image} alt={person.name} className="h-14 w-14 rounded-full border border-slate-200 object-cover bg-white" />
                    ) : (
                      <div className="h-14 w-14 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500 text-sm">
                        {person.name ? person.name.charAt(0).toUpperCase() : '?'}
                      </div>
                    )}
                  </div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Nombre completo
                    <input value={person.name} maxLength={120} onChange={e => updatePerson(index, 'name', e.target.value)} className="admin-input mt-1" placeholder="Ej. Carlos Mendoza" />
                  </label>
                  <label className="block text-xs font-semibold text-slate-700">
                    Cargo o puesto
                    <input value={person.role} maxLength={120} onChange={e => updatePerson(index, 'role', e.target.value)} className="admin-input mt-1" placeholder="Ej. Gerente General" />
                  </label>
                  <label className="block text-xs font-semibold text-slate-700">
                    URL de la foto
                    <input value={person.image} maxLength={1000} onChange={e => updatePerson(index, 'image', e.target.value)} className="admin-input mt-1" placeholder="https://..." />
                  </label>
                  <button
                    type="button"
                    onClick={() => setTeam(curr => curr.filter((_, i) => i !== index))}
                    className="admin-action admin-action-danger"
                    aria-label={`Eliminar a ${person.name || 'persona'}`}
                    title="Eliminar persona"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </Section>

      {/* 4. SECCIÓN LLAMADO A LA ACCIÓN (CTA) */}
      <Section title="Llamado a la Acción (CTA final)" description="Bloque de contacto al pie de la página Nosotros.">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-slate-700">
            Etiqueta del llamado a la acción
            <input value={copy.aboutCtaEyebrow} maxLength={100} onChange={e => updateField('aboutCtaEyebrow', e.target.value)} className="admin-input mt-1.5" placeholder="Estamos para ayudarte" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Texto del botón
            <input value={copy.aboutCtaButton} maxLength={80} onChange={e => updateField('aboutCtaButton', e.target.value)} className="admin-input mt-1.5" placeholder="Solicitar asesoría" />
          </label>
          <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
            Título o mensaje del llamado a la acción
            <textarea value={copy.aboutCtaTitle} maxLength={500} rows={2} onChange={e => updateField('aboutCtaTitle', e.target.value)} className="admin-input mt-1.5 resize-y" placeholder="Encuentra la tecnología que tu proyecto necesita." />
          </label>
        </div>
      </Section>

      {/* Botón flotante/inferior de guardar */}
      <div className="sticky bottom-4 z-20 flex justify-end">
        <button
          type="submit"
          disabled={isSavingSettings}
          className={`admin-btn shadow-lg ${saved ? 'bg-emerald-600 text-white' : 'admin-btn-primary'}`}
        >
          {isSavingSettings ? <Loader2 className="h-4 w-4 animate-spin" /> : saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
          {saved ? 'Cambios guardados con éxito' : 'Guardar cambios de Nosotros'}
        </button>
      </div>
    </form>
  );
}
