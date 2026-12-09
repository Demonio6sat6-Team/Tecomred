import { useState } from 'react';
import { Building2, BriefcaseBusiness, Loader2, Pencil, Plus, Server, Shield, Trash2, Wifi } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useAdmin, type Project } from '../../context/AdminContext';
import { adminAlert } from '../../utils/adminAlerts';
import { projectSchema, validate, type FieldErrors } from '../../utils/adminValidation';
import { EmptyState, Field, Modal, PageHeader } from '../../components/admin/AdminUI';

type ProjectForm = Omit<Project, 'tags'> & { tags: string };

const emptyProject: ProjectForm = { title: '', description: '', tags: '', year: String(new Date().getFullYear()), icon: 'building' };
const iconByType: Record<Project['icon'], LucideIcon> = {
  building: Building2,
  wifi: Wifi,
  server: Server,
  shield: Shield,
};
const iconLabels: Record<Project['icon'], string> = {
  building: 'Edificio / empresa',
  wifi: 'Conectividad Wi-Fi',
  server: 'Servidores',
  shield: 'Seguridad',
};

export default function AdminProjects() {
  const { settings, saveSettings, isSavingSettings } = useAdmin();
  const projects = settings.projects ?? [];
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

  const save = async (event: React.FormEvent<HTMLFormElement>) => {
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

  const remove = async (index: number) => {
    const project = projects[index];
    if (!project || !await adminAlert.confirmDelete('¿Eliminar proyecto?', `“${project.title}” dejará de mostrarse en la página de proyectos.`)) return;
    const ok = await saveSettings({ projects: projects.filter((_, itemIndex) => itemIndex !== index) });
    if (ok) void adminAlert.success('Proyecto eliminado');
    else void adminAlert.error('No se pudo eliminar el proyecto. Revisa la conexión con el servidor.');
  };

  return (
    <div className="space-y-5">
      <PageHeader title="Proyectos" description="Agrega y administra los proyectos que se muestran en el portafolio público."
        actions={<button onClick={openAdd} className="admin-btn admin-btn-primary"><Plus className="h-4 w-4" /> Agregar proyecto</button>} />

      {projects.length === 0 ? (
        <section className="admin-card">
          <EmptyState icon={BriefcaseBusiness} title="Aún no hay proyectos" text="Agrega el primer proyecto para mostrarlo en el portafolio público."
            action={<button onClick={openAdd} className="admin-btn admin-btn-primary"><Plus className="h-4 w-4" /> Agregar proyecto</button>} />
        </section>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
          {projects.map((project, index) => {
            const Icon = iconByType[project.icon];
            return (
              <article key={`${project.title}-${index}`} className="admin-card flex flex-col p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon className="h-5 w-5" /></span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">{project.year}</span>
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-900">{project.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{project.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map(tag => <span key={tag} className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{tag}</span>)}
                </div>
                <div className="mt-4 flex gap-2 border-t border-slate-100 pt-3">
                  <button onClick={() => openEdit(index)} className="admin-btn admin-btn-secondary admin-btn-sm flex-1"><Pencil className="h-3.5 w-3.5" /> Editar</button>
                  <button onClick={() => void remove(index)} className="admin-btn admin-btn-secondary admin-btn-sm text-rose-600 hover:!bg-rose-50" aria-label={`Eliminar ${project.title}`}><Trash2 className="h-3.5 w-3.5" /></button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {open && (
        <Modal title={editingIndex === null ? 'Agregar proyecto' : 'Editar proyecto'} subtitle="Completa la información del proyecto" icon={BriefcaseBusiness} onClose={() => setOpen(false)}
          footer={<>
            <button type="button" onClick={() => setOpen(false)} className="admin-btn admin-btn-secondary">Cancelar</button>
            <button type="submit" form="project-form" disabled={isSavingSettings} className="admin-btn admin-btn-primary">{isSavingSettings && <Loader2 className="h-4 w-4 animate-spin" />}Guardar proyecto</button>
          </>}>
          <form id="project-form" onSubmit={event => void save(event)} noValidate className="grid gap-4 sm:grid-cols-2">
            <Field label="Nombre del proyecto" required error={errors.title} className="sm:col-span-2">
              {props => <input {...props} value={form.title} maxLength={120} onChange={event => setForm(current => ({ ...current, title: event.target.value }))} placeholder="Ej. Red corporativa — Empresa" className="admin-input" />}
            </Field>
            <Field label="Descripción" required error={errors.description} className="sm:col-span-2">
              {props => <textarea {...props} value={form.description} maxLength={2000} rows={4} onChange={event => setForm(current => ({ ...current, description: event.target.value }))} placeholder="Describe el trabajo realizado" className="admin-input resize-y" />}
            </Field>
            <Field label="Etiquetas" error={errors.tags} hint="Sepáralas con comas, por ejemplo: Cisco, VLANs">
              {props => <input {...props} value={form.tags} maxLength={500} onChange={event => setForm(current => ({ ...current, tags: event.target.value }))} placeholder="Cisco, Cableado, VLANs" className="admin-input" />}
            </Field>
            <Field label="Año" required error={errors.year}>
              {props => <input {...props} type="number" min="1900" max="9999" step="1" value={form.year} onChange={event => setForm(current => ({ ...current, year: event.target.value }))} className="admin-input tabular" />}
            </Field>
            <Field label="Icono" error={errors.icon} className="sm:col-span-2">
              {props => <select {...props} value={form.icon} onChange={event => setForm(current => ({ ...current, icon: event.target.value as Project['icon'] }))} className="admin-input">
                {(Object.keys(iconLabels) as Project['icon'][]).map(icon => <option key={icon} value={icon}>{iconLabels[icon]}</option>)}
              </select>}
            </Field>
          </form>
        </Modal>
      )}
    </div>
  );
}
