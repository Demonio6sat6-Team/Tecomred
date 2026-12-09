import { useState, useEffect } from 'react';
import {
  Building2, BriefcaseBusiness, ChevronDown, ChevronUp, ExternalLink,
  Loader2, Pencil, Plus, Save, Server, Shield, Trash2, Wifi, Check
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAdmin, type Project } from '../../context/AdminContext';
import { adminAlert } from '../../utils/adminAlerts';
import { projectSchema, validate, type FieldErrors } from '../../utils/adminValidation';
import { ContentTabs, EmptyState, Field, Modal, PageHeader } from '../../components/admin/AdminUI';

type ProjectForm = Omit<Project, 'tags'> & { tags: string };

const emptyProject: ProjectForm = {
  title: '',
  description: '',
  tags: '',
  year: String(new Date().getFullYear()),
  icon: 'building',
};

const iconByType: Record<Project['icon'], LucideIcon> = {
  building: Building2,
  wifi: Wifi,
  server: Server,
  shield: Shield,
};

const iconLabels: Record<Project['icon'], string> = {
  building: 'Edificio / Infraestructura',
  wifi: 'Conectividad Wi-Fi y Enlaces',
  server: 'Servidores y Data Center',
  shield: 'Seguridad y Firewalls',
};

export default function AdminProjects() {
  const { settings, saveSettings, isSavingSettings } = useAdmin();
  const projects = settings.projects ?? [];

  // Estado para la cabecera y textos de la página pública
  const [headerTexts, setHeaderTexts] = useState({
    projectsBadge: settings.projectsBadge || 'Portafolio',
    projectsTitle: settings.projectsTitle || 'Proyectos que hablan por',
    projectsTitleHighlight: settings.projectsTitleHighlight || 'nuestra experiencia',
    projectsDescription: settings.projectsDescription || 'Hemos ejecutado proyectos de redes y tecnología para empresas, instituciones públicas y comunidades en todo el Perú. Cada proyecto es un testimonio de nuestro compromiso con la calidad.',
    projectsCtaTitle: settings.projectsCtaTitle || '¿Tienes un proyecto en mente?',
    projectsCtaDescription: settings.projectsCtaDescription || 'Cuéntanos tu necesidad y te preparamos una solución a medida.',
    projectsCtaButton: settings.projectsCtaButton || 'Contáctanos',
  });
  const [headerSaved, setHeaderSaved] = useState(false);
  const [showHeaderSettings, setShowHeaderSettings] = useState(false);

  // Sincronizar cambios de settings
  useEffect(() => {
    setHeaderTexts({
      projectsBadge: settings.projectsBadge || 'Portafolio',
      projectsTitle: settings.projectsTitle || 'Proyectos que hablan por',
      projectsTitleHighlight: settings.projectsTitleHighlight || 'nuestra experiencia',
      projectsDescription: settings.projectsDescription || 'Hemos ejecutado proyectos de redes y tecnología para empresas, instituciones públicas y comunidades en todo el Perú. Cada proyecto es un testimonio de nuestro compromiso con la calidad.',
      projectsCtaTitle: settings.projectsCtaTitle || '¿Tienes un proyecto en mente?',
      projectsCtaDescription: settings.projectsCtaDescription || 'Cuéntanos tu necesidad y te preparamos una solución a medida.',
      projectsCtaButton: settings.projectsCtaButton || 'Contáctanos',
    });
  }, [settings]);

  // Modal para agregar / editar proyectos
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<ProjectForm>(emptyProject);
  const [errors, setErrors] = useState<FieldErrors>({});

  const openAdd = () => {
    if (projects.length >= 100) {
      void adminAlert.error('No se pueden agregar más de 100 proyectos.');
      return;
    }
    setEditingIndex(null);
    setForm(emptyProject);
    setErrors({});
    setOpen(true);
  };

  const openEdit = (index: number) => {
    const project = projects[index];
    if (!project) return;
    setEditingIndex(index);
    setForm({ ...project, tags: project.tags.join(', ') });
    setErrors({});
    setOpen(true);
  };

  const saveHeaderTexts = async (e: React.FormEvent) => {
    e.preventDefault();
    const ok = await saveSettings(headerTexts);
    if (ok) {
      setHeaderSaved(true);
      window.setTimeout(() => setHeaderSaved(false), 2000);
      void adminAlert.success('Textos de proyectos guardados');
    } else {
      void adminAlert.error('No se pudieron guardar los textos. Revisa la conexión.');
    }
  };

  const saveProject = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const projectInput = {
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      year: form.year.trim(),
      tags: form.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    };
    const result = validate(projectSchema, projectInput);
    if (!result.ok || !result.data) {
      setErrors(result.errors);
      void adminAlert.validation(result.messages);
      return;
    }

    const next = [...projects];
    if (editingIndex === null) next.unshift(result.data);
    else next[editingIndex] = result.data;
    const ok = await saveSettings({ projects: next });
    if (!ok) {
      void adminAlert.error('No se pudo guardar el proyecto. Revisa la conexión con el servidor.');
      return;
    }
    setOpen(false);
    void adminAlert.success(editingIndex === null ? 'Proyecto agregado' : 'Proyecto actualizado');
  };

  const removeProject = async (index: number) => {
    const project = projects[index];
    if (!project || !await adminAlert.confirmDelete('¿Eliminar proyecto?', `“${project.title}” dejará de mostrarse en la página de proyectos.`)) return;
    const ok = await saveSettings({ projects: projects.filter((_, itemIndex) => itemIndex !== index) });
    if (ok) void adminAlert.success('Proyecto eliminado');
    else void adminAlert.error('No se pudo eliminar el proyecto. Revisa la conexión con el servidor.');
  };

  const moveProject = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const next = [...projects];
    const temp = next[index];
    next[index] = next[targetIndex];
    next[targetIndex] = temp;
    await saveSettings({ projects: next });
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <PageHeader
          title="Sección Proyectos"
          description="Administra los proyectos destacados y los textos de la página pública /proyectos."
        />
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/proyectos"
            target="_blank"
            rel="noreferrer"
            className="admin-btn admin-btn-secondary"
            title="Ver cómo se ve en la tienda pública"
          >
            <ExternalLink className="h-4 w-4" /> Ver página
          </a>
          <button onClick={openAdd} className="admin-btn admin-btn-primary">
            <Plus className="h-4 w-4" /> Agregar proyecto
          </button>
        </div>
      </div>

      {/* Tabs para alternar fácilmente entre Nosotros y Proyectos */}
      <ContentTabs active="proyectos" />

      {/* CONFIGURACIÓN DE TEXTOS Y PORTADA DE LA PÁGINA */}
      <section className="admin-card p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between cursor-pointer" onClick={() => setShowHeaderSettings(v => !v)}>
          <div>
            <h3 className="text-base font-bold text-slate-900">Textos de la página de proyectos</h3>
            <p className="mt-0.5 text-xs text-slate-500">Personaliza el título, subtítulo, descripción y bloque de contacto final.</p>
          </div>
          <button
            type="button"
            className="text-xs font-semibold text-violet-600 hover:text-violet-700 flex items-center gap-1"
          >
            {showHeaderSettings ? 'Ocultar campos' : 'Editar textos de la página'}
            {showHeaderSettings ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>
        </div>

        {showHeaderSettings && (
          <form onSubmit={e => void saveHeaderTexts(e)} className="border-t border-slate-100 pt-4 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-700">
                Etiqueta superior (Badge)
                <input
                  value={headerTexts.projectsBadge}
                  maxLength={100}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsBadge: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="Portafolio"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Título principal (primera parte)
                <input
                  value={headerTexts.projectsTitle}
                  maxLength={150}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsTitle: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="Proyectos que hablan por"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Título resaltado (degradado)
                <input
                  value={headerTexts.projectsTitleHighlight}
                  maxLength={150}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsTitleHighlight: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="nuestra experiencia"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Botón del llamado a la acción final
                <input
                  value={headerTexts.projectsCtaButton}
                  maxLength={80}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsCtaButton: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="Contáctanos"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700 sm:col-span-2">
                Descripción de la cabecera
                <textarea
                  value={headerTexts.projectsDescription}
                  maxLength={2000}
                  rows={2}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsDescription: e.target.value }))}
                  className="admin-input mt-1.5 resize-y"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Título del bloque final (CTA)
                <input
                  value={headerTexts.projectsCtaTitle}
                  maxLength={150}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsCtaTitle: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="¿Tienes un proyecto en mente?"
                />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Descripción del bloque final (CTA)
                <input
                  value={headerTexts.projectsCtaDescription}
                  maxLength={300}
                  onChange={e => setHeaderTexts(curr => ({ ...curr, projectsCtaDescription: e.target.value }))}
                  className="admin-input mt-1.5"
                  placeholder="Cuéntanos tu necesidad y te preparamos una solución a medida."
                />
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={isSavingSettings}
                className={`admin-btn ${headerSaved ? 'bg-emerald-600 text-white' : 'admin-btn-primary'}`}
              >
                {isSavingSettings ? <Loader2 className="h-4 w-4 animate-spin" /> : headerSaved ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                {headerSaved ? 'Textos guardados' : 'Guardar textos de la página'}
              </button>
            </div>
          </form>
        )}
      </section>

      {/* LISTA DE PROYECTOS DEL PORTAFOLIO */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Listado de Proyectos ({projects.length})</h3>
            <p className="text-xs text-slate-500">Estos proyectos se muestran ordenados en la cuadrícula pública.</p>
          </div>
          <button onClick={openAdd} className="admin-btn admin-btn-primary admin-btn-sm">
            <Plus className="h-3.5 w-3.5" /> Nuevo proyecto
          </button>
        </div>

        {projects.length === 0 ? (
          <section className="admin-card">
            <EmptyState
              icon={BriefcaseBusiness}
              title="Aún no hay proyectos cargados"
              text="Agrega el primer proyecto realizado para que tus clientes vean tu experiencia en redes e infraestructura."
              action={<button onClick={openAdd} className="admin-btn admin-btn-primary"><Plus className="h-4 w-4" /> Agregar primer proyecto</button>}
            />
          </section>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((project, index) => {
              const Icon = iconByType[project.icon] ?? Building2;
              return (
                <article key={`${project.title}-${index}`} className="admin-card flex flex-col p-5 hover:border-slate-300 transition-colors">
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet-50 text-violet-700 shadow-xs">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-700">
                        {project.year}
                      </span>
                      <div className="flex flex-col ml-1">
                        <button
                          type="button"
                          disabled={index === 0}
                          onClick={() => void moveProject(index, 'up')}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                          title="Subir"
                        >
                          <ChevronUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={index === projects.length - 1}
                          onClick={() => void moveProject(index, 'down')}
                          className="p-0.5 text-slate-400 hover:text-slate-700 disabled:opacity-20"
                          title="Bajar"
                        >
                          <ChevronDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <h3 className="mt-4 text-sm font-bold text-slate-900 leading-snug">{project.title}</h3>
                  <p className="mt-2 flex-1 text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">{project.description}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.tags.map(tag => (
                      <span key={tag} className="rounded-full border border-violet-100 bg-violet-50 px-2.5 py-0.5 text-[11px] font-medium text-violet-700">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                    <button onClick={() => openEdit(index)} className="admin-btn admin-btn-secondary admin-btn-sm flex-1">
                      <Pencil className="h-3.5 w-3.5" /> Editar
                    </button>
                    <button
                      onClick={() => void removeProject(index)}
                      className="admin-btn admin-btn-secondary admin-btn-sm text-rose-600 hover:!bg-rose-50"
                      aria-label={`Eliminar ${project.title}`}
                      title="Eliminar proyecto"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* MODAL CREAR / EDITAR PROYECTO */}
      {open && (
        <Modal
          title={editingIndex === null ? 'Agregar nuevo proyecto' : 'Editar proyecto'}
          subtitle="Completa la información del proyecto ejecutado"
          icon={BriefcaseBusiness}
          onClose={() => setOpen(false)}
          footer={
            <>
              <button type="button" onClick={() => setOpen(false)} className="admin-btn admin-btn-secondary">
                Cancelar
              </button>
              <button type="submit" form="project-form" disabled={isSavingSettings} className="admin-btn admin-btn-primary">
                {isSavingSettings && <Loader2 className="h-4 w-4 animate-spin" />}
                {editingIndex === null ? 'Guardar proyecto' : 'Actualizar proyecto'}
              </button>
            </>
          }
        >
          <form id="project-form" onSubmit={event => void saveProject(event)} noValidate className="grid gap-4 sm:grid-cols-2">
            <Field label="Título del proyecto" required error={errors.title} className="sm:col-span-2">
              {props => (
                <input
                  {...props}
                  value={form.title}
                  maxLength={120}
                  onChange={event => setForm(current => ({ ...current, title: event.target.value }))}
                  placeholder="Ej. Red Corporativa — Empresa Minera"
                  className="admin-input"
                />
              )}
            </Field>

            <Field label="Icono representativo" error={errors.icon}>
              {props => (
                <select
                  {...props}
                  value={form.icon}
                  onChange={event => setForm(current => ({ ...current, icon: event.target.value as Project['icon'] }))}
                  className="admin-input cursor-pointer"
                >
                  {(Object.keys(iconLabels) as Project['icon'][]).map(icon => (
                    <option key={icon} value={icon}>{iconLabels[icon]}</option>
                  ))}
                </select>
              )}
            </Field>

            <Field label="Año de ejecución" required error={errors.year}>
              {props => (
                <input
                  {...props}
                  type="number"
                  min="1900"
                  max="2099"
                  step="1"
                  value={form.year}
                  onChange={event => setForm(current => ({ ...current, year: event.target.value }))}
                  className="admin-input tabular"
                  placeholder="2026"
                />
              )}
            </Field>

            <Field label="Etiquetas o tecnologías" error={errors.tags} hint="Sepáralas por coma (ej. Cisco, Fibra Óptica, VLANs)" className="sm:col-span-2">
              {props => (
                <input
                  {...props}
                  value={form.tags}
                  maxLength={500}
                  onChange={event => setForm(current => ({ ...current, tags: event.target.value }))}
                  placeholder="Cisco, Cableado Cat6A, VLANs"
                  className="admin-input"
                />
              )}
            </Field>

            <Field label="Descripción del trabajo realizado" required error={errors.description} className="sm:col-span-2">
              {props => (
                <textarea
                  {...props}
                  value={form.description}
                  maxLength={2000}
                  rows={4}
                  onChange={event => setForm(current => ({ ...current, description: event.target.value }))}
                  placeholder="Detalla qué necesidad resolvió el proyecto, qué equipos se instalaron y el impacto..."
                  className="admin-input resize-y"
                />
              )}
            </Field>
          </form>
        </Modal>
      )}
    </div>
  );
}
