
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createClient } from "../../../lib/supabase/client";

type Project = {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  project_url: string | null;
  github_url: string | null;
  technologies: string[] | null;
  published: boolean;
  sort_order: number;
};

const emptyForm = {
  title: "",
  description: "",
  image_url: "",
  project_url: "",
  github_url: "",
  technologies: "",
  published: false,
  sort_order: 0,
};

export default function ProjectsAdminPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const supabase = createClient();

  const loadProjects = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError("Nou pa kapab chaje pwojè yo: " + error.message);
    } else {
      setProjects((data ?? []) as Project[]);
    }

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    void loadProjects();
  }, [loadProjects]);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | boolean | number
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function editProject(project: Project) {
    setEditingId(project.id);
    setForm({
      title: project.title,
      description: project.description,
      image_url: project.image_url ?? "",
      project_url: project.project_url ?? "",
      github_url: project.github_url ?? "",
      technologies: (project.technologies ?? []).join(", "),
      published: project.published,
      sort_order: project.sort_order ?? 0,
    });

    setSuccess("");
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      image_url: form.image_url.trim() || null,
      project_url: form.project_url.trim() || null,
      github_url: form.github_url.trim() || null,
      technologies: form.technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean),
      published: form.published,
      sort_order: Number(form.sort_order) || 0,
    };

    if (!payload.title || !payload.description) {
      setError("Tit ak deskripsyon pwojè a obligatwa.");
      setSaving(false);
      return;
    }

    const result = editingId
      ? await supabase
          .from("projects")
          .update(payload)
          .eq("id", editingId)
      : await supabase.from("projects").insert(payload);

    if (result.error) {
      setError("Pwojè a pa t kapab anrejistre: " + result.error.message);
      setSaving(false);
      return;
    }

    setSuccess(
      editingId
        ? "Pwojè a modifye avèk siksè."
        : "Nouvo pwojè a ajoute avèk siksè."
    );

    resetForm();
    await loadProjects();
    setSaving(false);
  }

  async function deleteProject(project: Project) {
    const confirmed = window.confirm(
      `Èske ou sèten ou vle efase pwojè "${project.title}"?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const { error } = await supabase
      .from("projects")
      .delete()
      .eq("id", project.id);

    if (error) {
      setError("Pwojè a pa t kapab efase: " + error.message);
      return;
    }

    setSuccess("Pwojè a efase avèk siksè.");
    if (editingId === project.id) resetForm();
    await loadProjects();
  }

  async function togglePublished(project: Project) {
    setError("");
    setSuccess("");

    const { error } = await supabase
      .from("projects")
      .update({ published: !project.published })
      .eq("id", project.id);

    if (error) {
      setError("Estati piblikasyon an pa t kapab chanje: " + error.message);
      return;
    }

    setSuccess("Estati pwojè a modifye.");
    await loadProjects();
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">CARLOSDEV / ADMIN</p>
          <h1>Jesyon pwojè yo</h1>
          <p className="admin-subtitle">
            Ajoute, modifye, pibliye oswa efase pwojè portfolio ou yo.
          </p>
        </div>

        <a href="/admin" className="admin-logout">
          Retounen Dashboard
        </a>
      </header>

      <section className="admin-section">
        <div className="admin-welcome">
          <div>
            <h2>{editingId ? "Modifye pwojè" : "Ajoute yon pwojè"}</h2>
            <p>Ranpli enfòmasyon pwojè a anba a.</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="admin-card"
          style={{ marginTop: 20, display: "grid", gap: 16 }}
        >
          <label className="project-field">
            Tit pwojè a *
            <input
              value={form.title}
              onChange={(e) => updateField("title", e.target.value)}
              required
              maxLength={150}
              placeholder="Egzanp: E-commerce Website"
            />
          </label>

          <label className="project-field">
            Deskripsyon *
            <textarea
              value={form.description}
              onChange={(e) => updateField("description", e.target.value)}
              required
              maxLength={3000}
              rows={4}
              placeholder="Dekri pwojè a..."
            />
          </label>

          <label className="project-field">
            URL imaj
            <input
              type="url"
              value={form.image_url}
              onChange={(e) => updateField("image_url", e.target.value)}
              placeholder="https://example.com/image.jpg"
            />
          </label>

          <label className="project-field">
            URL Demo
            <input
              type="url"
              value={form.project_url}
              onChange={(e) => updateField("project_url", e.target.value)}
              placeholder="https://example.com"
            />
          </label>

          <label className="project-field">
            URL GitHub
            <input
              type="url"
              value={form.github_url}
              onChange={(e) => updateField("github_url", e.target.value)}
              placeholder="https://github.com/username/project"
            />
          </label>

          <label className="project-field">
            Teknoloji (separe yo ak vigil)
            <input
              value={form.technologies}
              onChange={(e) => updateField("technologies", e.target.value)}
              placeholder="React, Next.js, TypeScript"
            />
          </label>

          <label className="project-field">
            Lòd afichaj
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) =>
                updateField("sort_order", Number(e.target.value))
              }
            />
          </label>

          <label className="project-checkbox">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => updateField("published", e.target.checked)}
            />
            Pibliye pwojè sa a sou portfolio piblik la
          </label>

          {error && (
            <p role="alert" className="project-error">
              {error}
            </p>
          )}
          {success && <p className="project-success">{success}</p>}

          <div className="project-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Ap anrejistre..."
                : editingId
                  ? "Sove modifikasyon"
                  : "Ajoute pwojè"}
            </button>

            {editingId && (
              <button type="button" onClick={resetForm}>
                Anile modifikasyon
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Tout pwojè yo ({projects.length})</h2>
            <p>Men pwojè ki anrejistre nan bazdone a.</p>
          </div>
        </div>

        {loading ? (
          <p>Ap chaje pwojè yo...</p>
        ) : projects.length === 0 ? (
          <div className="admin-card">
            Pa gen pwojè nan bazdone a pou kounye a.
          </div>
        ) : (
          <div className="admin-grid">
            {projects.map((project) => (
              <article className="admin-card" key={project.id}>
                <div className="admin-card-top">
                  <h3>{project.title}</h3>
                  <span className="admin-count">
                    {project.published ? "Wi" : "Non"}
                  </span>
                </div>

                <p>{project.description}</p>

                <p>
                  <strong>Teknoloji:</strong>{" "}
                  {(project.technologies ?? []).join(", ") || "Pa espesifye"}
                </p>

                <p>
                  <strong>Estati:</strong>{" "}
                  {project.published ? "Pibliye" : "An brouyon"}
                </p>

                <div className="project-actions">
                  <button type="button" onClick={() => editProject(project)}>
                    Modifye
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublished(project)}
                  >
                    {project.published ? "Kache" : "Pibliye"}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteProject(project)}
                  >
                    Efase
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
