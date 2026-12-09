import { useEffect, useRef, useState } from 'react';
import { Check, Plus, Save, Trash2 } from 'lucide-react';
import { useAdmin, type AboutPerson, type StoreSettings } from '../../context/AdminContext';
import { adminAlert } from '../../utils/adminAlerts';
import { PageHeader } from '../../components/admin/AdminUI';

type AboutCopyKey = keyof Pick<StoreSettings,
  | 'aboutBadge' | 'aboutExploreButton' | 'aboutContactButton' | 'aboutTitleMain' | 'aboutTitleHighlight'
  | 'aboutDescription' | 'aboutHighlight1' | 'aboutHighlight2' | 'aboutHeroCard1Title'
  | 'aboutHeroCard1Description' | 'aboutHeroCard2Title' | 'aboutHeroCard2Description'
  | 'aboutNetworkLabel' | 'aboutProductImageTitle' | 'aboutImage1' | 'aboutImage2' | 'aboutPurposeEyebrow' | 'aboutPurposeTitle'
  | 'aboutPurposeDescription' | 'aboutMissionTitle' | 'aboutVisionTitle' | 'aboutTeamEyebrow'
  | 'aboutTeamTitle' | 'aboutTeamDescription' | 'aboutCtaEyebrow' | 'aboutCtaTitle' | 'aboutCtaButton'
>;

const copyFields: { key: AboutCopyKey; label: string; multiline?: boolean }[] = [
  { key: 'aboutBadge', label: 'Etiqueta superior' },
  { key: 'aboutTitleMain', label: 'Título principal (primera parte)' },
  { key: 'aboutTitleHighlight', label: 'Título principal (texto resaltado)' },
  { key: 'aboutDescription', label: 'Descripción principal', multiline: true },
  { key: 'aboutExploreButton', label: 'Botón para ver productos' },
  { key: 'aboutContactButton', label: 'Botón de contacto' },
  { key: 'aboutHighlight1', label: 'Beneficio destacado 1' },
  { key: 'aboutHighlight2', label: 'Beneficio destacado 2' },
  { key: 'aboutNetworkLabel', label: 'Etiqueta de la imagen de conectividad' },
  { key: 'aboutImage1', label: 'Imagen principal (URL o ruta)' },
  { key: 'aboutHeroCard1Title', label: 'Título de la tarjeta de conectividad' },
  { key: 'aboutHeroCard1Description', label: 'Descripción de la tarjeta de conectividad' },
  { key: 'aboutHeroCard2Title', label: 'Título de la tarjeta de respaldo' },
  { key: 'aboutHeroCard2Description', label: 'Descripción de la tarjeta de respaldo' },
  { key: 'aboutProductImageTitle', label: 'Texto bajo la imagen de producto' },
  { key: 'aboutImage2', label: 'Imagen secundaria (URL o ruta)' },
  { key: 'aboutPurposeEyebrow', label: 'Etiqueta de misión y visión' },
  { key: 'aboutPurposeTitle', label: 'Título de misión y visión' },
  { key: 'aboutPurposeDescription', label: 'Descripción de misión y visión', multiline: true },
  { key: 'aboutMissionTitle', label: 'Título de misión' },
  { key: 'aboutVisionTitle', label: 'Título de visión' },
  { key: 'aboutTeamEyebrow', label: 'Etiqueta del equipo' },
  { key: 'aboutTeamTitle', label: 'Título del equipo' },
  { key: 'aboutTeamDescription', label: 'Descripción del equipo', multiline: true },
  { key: 'aboutCtaEyebrow', label: 'Etiqueta del llamado a la acción' },
  { key: 'aboutCtaTitle', label: 'Texto del llamado a la acción', multiline: true },
  { key: 'aboutCtaButton', label: 'Botón del llamado a la acción' },
];

const copyFrom = (settings: StoreSettings): Record<AboutCopyKey, string> =>
  Object.fromEntries(copyFields.map(({ key }) => [key, settings[key]])) as Record<AboutCopyKey, string>;

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <section className="admin-card space-y-4 p-5 sm:p-6">
      <div><h3 className="text-[15px]">{title}</h3>{description && <p className="mt-1 text-xs text-slate-500">{description}</p>}</div>
      {children}
    </section>
  );
}

export default function AdminAbout() {
  const { settings, saveSettings, isSavingSettings } = useAdmin();
  const [copy, setCopy] = useState(() => copyFrom(settings));
  const [mission, setMission] = useState(settings.aboutMission);
  const [vision, setVision] = useState(settings.aboutVision);
  const [team, setTeam] = useState<AboutPerson[]>(settings.aboutTeam);
  const [saved, setSaved] = useState(false);
  const dirtyRef = useRef(false);
  const currentDraft = JSON.stringify({ copy, mission, vision, team });
  const savedDraft = JSON.stringify({
    copy: copyFrom(settings), mission: settings.aboutMission, vision: settings.aboutVision, team: settings.aboutTeam,
  });
  const dirty = currentDraft !== savedDraft;

  useEffect(() => { dirtyRef.current = dirty; }, [dirty]);
  useEffect(() => {
    if (dirtyRef.current) return;
    setCopy(copyFrom(settings));
    setMission(settings.aboutMission);
    setVision(settings.aboutVision);
    setTeam(settings.aboutTeam);
  }, [settings]);

  const updatePerson = (index: number, field: keyof AboutPerson, value: string) => {
    setTeam(current => current.map((person, i) => i === index ? { ...person, [field]: value } : person));
  };

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    const ok = await saveSettings({ ...copy, aboutMission: mission, aboutVision: vision, aboutTeam: team });
    if (ok) {
      setSaved(true);
      window.setTimeout(() => setSaved(false), 2000);
      void adminAlert.success('Contenido guardado');
    } else {
      void adminAlert.error('No se pudo guardar el contenido. Revisa la conexión con el servidor.');
    }
  };

  return (
    <form onSubmit={event => void save(event)} className="space-y-5">
      <PageHeader title="Nosotros" description="Edita los textos públicos, la misión, la visión y el equipo que aparecen en la página Nosotros." />

      <Section title="Presentación" description="Texto principal y elementos destacados de la parte superior de la página.">
        <div className="grid gap-4 sm:grid-cols-2">
          {copyFields.slice(0, 14).map(({ key, label, multiline }) => (
            <label key={key} className={`block text-sm font-medium text-slate-700 ${multiline ? 'sm:col-span-2' : ''}`}>
              {label}
              {multiline
                ? <textarea value={copy[key]} maxLength={10000} rows={3} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5 resize-y" />
                : <input value={copy[key]} maxLength={500} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5" />}
            </label>
          ))}
        </div>
      </Section>

      <Section title="Misión y visión">
        <div className="grid gap-4 sm:grid-cols-2">
          {copyFields.slice(14, 19).filter(field => field.key !== 'aboutMissionTitle' && field.key !== 'aboutVisionTitle').map(({ key, label, multiline }) => (
            <label key={key} className={`block text-sm font-medium text-slate-700 ${multiline ? 'sm:col-span-2' : ''}`}>
              {label}
              {multiline
                ? <textarea value={copy[key]} maxLength={10000} rows={3} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5 resize-y" />
                : <input value={copy[key]} maxLength={500} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5" />}
            </label>
          ))}
          <label className="block text-sm font-medium text-slate-700">Título de misión<input value={copy.aboutMissionTitle} maxLength={500} onChange={event => setCopy(current => ({ ...current, aboutMissionTitle: event.target.value }))} className="admin-input mt-1.5" /></label>
          <label className="block text-sm font-medium text-slate-700">Misión<textarea value={mission} maxLength={10000} rows={3} onChange={event => setMission(event.target.value)} className="admin-input mt-1.5 resize-y" /></label>
          <label className="block text-sm font-medium text-slate-700">Título de visión<input value={copy.aboutVisionTitle} maxLength={500} onChange={event => setCopy(current => ({ ...current, aboutVisionTitle: event.target.value }))} className="admin-input mt-1.5" /></label>
          <label className="block text-sm font-medium text-slate-700">Visión<textarea value={vision} maxLength={10000} rows={3} onChange={event => setVision(event.target.value)} className="admin-input mt-1.5 resize-y" /></label>
        </div>
      </Section>

      <Section title="Equipo" description="Edita los encabezados de la sección y administra las personas mostradas en la página.">
        <div className="grid gap-4 sm:grid-cols-2">
          {copyFields.slice(19, 22).map(({ key, label, multiline }) => (
            <label key={key} className={`block text-sm font-medium text-slate-700 ${multiline ? 'sm:col-span-2' : ''}`}>
              {label}
              {multiline
                ? <textarea value={copy[key]} maxLength={10000} rows={3} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5 resize-y" />
                : <input value={copy[key]} maxLength={500} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5" />}
            </label>
          ))}
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div><h4 className="text-sm font-bold text-slate-900">Personas del equipo</h4><p className="mt-1 text-xs text-slate-500">Nombre, cargo e imagen de cada persona.</p></div>
          <button type="button" onClick={() => setTeam(current => [...current, { name: '', role: '', image: '' }])} className="admin-btn admin-btn-primary"><Plus className="h-4 w-4" /> Agregar persona</button>
        </div>
        <div className="space-y-3">
          {team.map((person, index) => (
            <div key={index} className="grid items-end gap-3 rounded-xl border border-slate-200 bg-slate-50/50 p-4 md:grid-cols-[72px_1fr_1fr_1fr_auto]">
              <div><label className="mb-1 block text-xs text-slate-500">Foto</label>{person.image ? <img src={person.image} alt="Vista previa" className="h-16 w-16 rounded-full border border-slate-200 object-cover" /> : <div className="h-16 w-16 rounded-full bg-slate-200" />}</div>
              <label className="block text-xs text-slate-600">Nombre<input value={person.name} maxLength={500} onChange={event => updatePerson(index, 'name', event.target.value)} className="admin-input mt-1" placeholder="Nombre completo" /></label>
              <label className="block text-xs text-slate-600">Cargo<input value={person.role} maxLength={500} onChange={event => updatePerson(index, 'role', event.target.value)} className="admin-input mt-1" placeholder="Cargo" /></label>
              <label className="block text-xs text-slate-600">URL de imagen<input value={person.image} maxLength={10000} onChange={event => updatePerson(index, 'image', event.target.value)} className="admin-input mt-1" placeholder="https://..." /></label>
              <button type="button" onClick={() => setTeam(current => current.filter((_, i) => i !== index))} className="admin-action admin-action-danger" aria-label={`Eliminar ${person.name || 'persona'}`}><Trash2 className="h-4 w-4" /></button>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Llamado a la acción">
        <div className="grid gap-4 sm:grid-cols-2">
          {copyFields.slice(22).map(({ key, label, multiline }) => (
            <label key={key} className={`block text-sm font-medium text-slate-700 ${multiline ? 'sm:col-span-2' : ''}`}>
              {label}
              {multiline
                ? <textarea value={copy[key]} maxLength={10000} rows={3} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5 resize-y" />
                : <input value={copy[key]} maxLength={500} onChange={event => setCopy(current => ({ ...current, [key]: event.target.value }))} className="admin-input mt-1.5" />}
            </label>
          ))}
        </div>
      </Section>

      <button type="submit" disabled={isSavingSettings} className={`admin-btn ${saved ? 'bg-emerald-500 text-white' : 'admin-btn-primary'}`}>
        {saved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />} {saved ? 'Guardado' : 'Guardar cambios'}
      </button>
    </form>
  );
}
