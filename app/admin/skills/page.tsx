
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { createClient } from "../../../lib/supabase/client";

type Skill = {
  id: string;
  name: string;
  category: string;
  level: number | null;
  published: boolean;
  sort_order: number;
};

const emptyForm = {
  name: "",
  category: "",
  level: 80,
  published: false,
  sort_order: 0,
};

export default function SkillsAdminPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadSkills = useCallback(async () => {
    setLoading(true);
    setError("");

    const supabase = createClient();

    const { data, error } = await supabase
      .from("skills")
      .select("*")
      .order("sort_order", { ascending: true });

    if (error) {
      setError("Nou pa kapab chaje konpetans yo: " + error.message);
    } else {
      setSkills((data ?? []) as Skill[]);
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadSkills();
  }, [loadSkills]);

  function updateField(
    field: keyof typeof emptyForm,
    value: string | number | boolean
  ) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  function editSkill(skill: Skill) {
    setEditingId(skill.id);
    setForm({
      name: skill.name,
      category: skill.category,
      level: skill.level ?? 80,
      published: skill.published,
      sort_order: skill.sort_order,
    });

    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      name: form.name.trim(),
      category: form.category.trim(),
      level: Math.min(100, Math.max(0, Number(form.level) || 0)),
      published: form.published,
      sort_order: Number(form.sort_order) || 0,
    };

    if (!payload.name || !payload.category) {
      setError("Non ak kategori konpetans lan obligatwa.");
      setSaving(false);
      return;
    }

    const supabase = createClient();

    const result = editingId
      ? await supabase
          .from("skills")
          .update(payload)
          .eq("id", editingId)
      : await supabase.from("skills").insert(payload);

    if (result.error) {
      setError("Konpetans lan pa t kapab anrejistre: " + result.error.message);
      setSaving(false);
      return;
    }

    setSuccess(
      editingId
        ? "Konpetans lan modifye avèk siksè."
        : "Nouvo konpetans lan ajoute avèk siksè."
    );

    resetForm();
    await loadSkills();
    setSaving(false);
  }

  async function deleteSkill(skill: Skill) {
    const confirmed = window.confirm(
      `Èske ou sèten ou vle efase "${skill.name}"?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    const supabase = createClient();

    const { error } = await supabase
      .from("skills")
      .delete()
      .eq("id", skill.id);

    if (error) {
      setError("Konpetans lan pa t kapab efase: " + error.message);
      return;
    }

    setSuccess("Konpetans lan efase avèk siksè.");

    if (editingId === skill.id) {
      resetForm();
    }

    await loadSkills();
  }

  async function togglePublished(skill: Skill) {
    setError("");
    setSuccess("");

    const supabase = createClient();

    const { error } = await supabase
      .from("skills")
      .update({ published: !skill.published })
      .eq("id", skill.id);

    if (error) {
      setError("Estati piblikasyon an pa t kapab chanje: " + error.message);
      return;
    }

    setSuccess("Estati konpetans lan modifye avèk siksè.");
    await loadSkills();
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">CARLOSDEV / ADMIN</p>
          <h1>Jesyon konpetans yo</h1>
          <p className="admin-subtitle">
            Ajoute, modifye, pibliye oswa efase konpetans ou yo.
          </p>
        </div>

        <a href="/admin" className="admin-logout">
          Retounen Dashboard
        </a>
      </header>

      <section className="admin-section">
        <div className="admin-welcome">
          <div>
            <h2>{editingId ? "Modifye konpetans" : "Ajoute yon konpetans"}</h2>
            <p>Ranpli enfòmasyon konpetans lan anba a.</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="admin-card"
          style={{ marginTop: 20, display: "grid", gap: 16 }}
        >
          <label className="project-field">
            Non konpetans lan *
            <input
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              required
              maxLength={100}
              placeholder="Egzanp: JavaScript"
            />
          </label>

          <label className="project-field">
            Kategori *
            <input
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              required
              maxLength={100}
              placeholder="Egzanp: Frontend, Backend, Design"
            />
          </label>

          <label className="project-field">
            Nivo konpetans (0–100)
            <input
              type="number"
              min="0"
              max="100"
              value={form.level}
              onChange={(e) => updateField("level", Number(e.target.value))}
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
            Pibliye konpetans sa a sou portfolio piblik la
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
                  : "Ajoute konpetans"}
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
            <h2>Tout konpetans yo ({skills.length})</h2>
            <p>Men konpetans ki anrejistre nan bazdone a.</p>
          </div>
        </div>

        {loading ? (
          <p>Ap chaje konpetans yo...</p>
        ) : skills.length === 0 ? (
          <div className="admin-card">
            Pa gen konpetans nan bazdone a pou kounye a.
          </div>
        ) : (
          <div className="admin-grid">
            {skills.map((skill) => (
              <article className="admin-card" key={skill.id}>
                <div className="admin-card-top">
                  <h3>{skill.name}</h3>
                  <span className="admin-count">
                    {skill.published ? "Wi" : "Non"}
                  </span>
                </div>

                <p>
                  <strong>Kategori:</strong> {skill.category}
                </p>

                <p>
                  <strong>Nivo:</strong> {skill.level ?? "Pa espesifye"}
                  {skill.level !== null ? "%" : ""}
                </p>

                <p>
                  <strong>Estati:</strong>{" "}
                  {skill.published ? "Pibliye" : "An brouyon"}
                </p>

                <div className="project-actions">
                  <button type="button" onClick={() => editSkill(skill)}>
                    Modifye
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublished(skill)}
                  >
                    {skill.published ? "Kache" : "Pibliye"}
                  </button>

                  <button type="button" onClick={() => deleteSkill(skill)}>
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
