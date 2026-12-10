
"use client";

import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
  type ChangeEvent,
} from "react";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/client";

type Experience = {
  id: string;
  company: string;
  position: string;
  description: string | null;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  published: boolean;
  sort_order: number;
};

const emptyForm = {
  company: "",
  position: "",
  description: "",
  start_date: "",
  end_date: "",
  is_current: false,
  published: false,
  sort_order: 0,
};

export default function AdminExperiencesPage() {
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadExperiences = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error: fetchError } = await supabase
        .from("experiences")
        .select("*")
        .order("sort_order", { ascending: true });

      if (fetchError) throw fetchError;

      setExperiences((data ?? []) as Experience[]);
    } catch (err) {
      console.error("Load experiences error:", err);
      setError("Nou pa kapab chaje eksperyans yo.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadExperiences();
  }, [loadExperiences]);

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value, type } = event.target;

    setForm((current) => ({
      ...current,
      [name]:
        type === "checkbox"
          ? (event.target as HTMLInputElement).checked
          : name === "sort_order"
            ? Number(value)
            : value,
    }));
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
    setSuccess("");
  }

  function editExperience(experience: Experience) {
    setEditingId(experience.id);

    setForm({
      company: experience.company,
      position: experience.position,
      description: experience.description ?? "",
      start_date: experience.start_date ?? "",
      end_date: experience.end_date ?? "",
      is_current: experience.is_current,
      published: experience.published,
      sort_order: experience.sort_order ?? 0,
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

    try {
      if (!form.company.trim() || !form.position.trim()) {
        setError("Tanpri ranpli non antrepriz la ak pòs la.");
        return;
      }

      if (
        form.start_date &&
        form.end_date &&
        form.end_date < form.start_date &&
        !form.is_current
      ) {
        setError("Dat fen an pa kapab anvan dat kòmansman an.");
        return;
      }

      const supabase = createClient();

      const payload = {
        company: form.company.trim(),
        position: form.position.trim(),
        description: form.description.trim() || null,
        start_date: form.start_date || null,
        end_date: form.is_current ? null : form.end_date || null,
        is_current: form.is_current,
        published: form.published,
        sort_order: form.sort_order,
      };

      const result = editingId
        ? await supabase
            .from("experiences")
            .update(payload)
            .eq("id", editingId)
        : await supabase.from("experiences").insert(payload);

      if (result.error) throw result.error;

      resetForm();

      setSuccess(
        editingId
          ? "Eksperyans lan modifye avèk siksè."
          : "Nouvo eksperyans lan ajoute avèk siksè."
      );

      await loadExperiences();
    } catch (err) {
      console.error("Save experience error:", err);
      setError("Gen yon pwoblèm pandan anrejistreman eksperyans lan.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteExperience(id: string) {
    const confirmed = window.confirm(
      "Èske ou sèten ou vle efase eksperyans sa a?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: deleteError } = await supabase
        .from("experiences")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      if (editingId === id) resetForm();

      await loadExperiences();
      setSuccess("Eksperyans lan efase avèk siksè.");
    } catch (err) {
      console.error("Delete experience error:", err);
      setError("Nou pa kapab efase eksperyans sa a.");
    }
  }

  async function togglePublished(experience: Experience) {
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("experiences")
        .update({ published: !experience.published })
        .eq("id", experience.id);

      if (updateError) throw updateError;

      await loadExperiences();

      setSuccess(
        experience.published
          ? "Eksperyans lan kache sou sit la."
          : "Eksperyans lan pibliye sou sit la."
      );
    } catch (err) {
      console.error("Toggle experience error:", err);
      setError("Nou pa kapab chanje estati piblikasyon an.");
    }
  }

 
function formatDate(date: string | null) {
  if (!date) return "Pa presize";

  const parsed = new Date(date.length === 10 ? `${date}T00:00:00` : date);

  if (Number.isNaN(parsed.getTime())) {
    return "Dat pa disponib";
  }

  return new Intl.DateTimeFormat("fr-FR", {
    month: "long",
    year: "numeric",
  }).format(parsed);
}


  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">CARLOSDEV / ADMINISTRATION</p>
          <h1>Jesyon eksperyans</h1>
          <p className="admin-subtitle">
            Jere eksperyans travay ak pwofesyonèl ou yo.
          </p>
        </div>

        <Link href="/admin" className="admin-logout">
          ← Retounen Dashboard
        </Link>
      </header>

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>
              {editingId ? "Modifye eksperyans" : "Ajoute yon eksperyans"}
            </h2>
            <p>Ranpli enfòmasyon sou eksperyans travay ou.</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          style={{
            display: "grid",
            gap: 18,
            maxWidth: 760,
            padding: 26,
            border: "1px solid #263750",
            borderRadius: 18,
            background: "#101a2b",
          }}
        >
          <label className="project-field">
            Non antrepriz la
            <input
              name="company"
              value={form.company}
              onChange={handleChange}
              placeholder="Egzanp: CarlosDev"
              required
              maxLength={150}
            />
          </label>

          <label className="project-field">
            Pòs ou te okipe a
            <input
              name="position"
              value={form.position}
              onChange={handleChange}
              placeholder="Egzanp: Développeur Web"
              required
              maxLength={150}
            />
          </label>

          <label className="project-field">
            Deskripsyon
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Dekri travay ak responsablite ou..."
              maxLength={3000}
            />
          </label>

          <label className="project-field">
            Dat kòmansman
            <input
              type="date"
              name="start_date"
              value={form.start_date}
              onChange={handleChange}
            />
          </label>

          <label className="project-field">
            Dat fen
            <input
              type="date"
              name="end_date"
              value={form.end_date}
              onChange={handleChange}
              disabled={form.is_current}
            />
          </label>

          <label className="project-checkbox">
            <input
              type="checkbox"
              name="is_current"
              checked={form.is_current}
              onChange={handleChange}
            />
            Mwen toujou ap travay nan antrepriz sa a
          </label>

          <label className="project-field">
            Lòd afichaj
            <input
              type="number"
              name="sort_order"
              value={form.sort_order}
              onChange={handleChange}
            />
          </label>

          <label className="project-checkbox">
            <input
              type="checkbox"
              name="published"
              checked={form.published}
              onChange={handleChange}
            />
            Pibliye eksperyans sa a sou sit la
          </label>

          {error && <p className="project-error">{error}</p>}
          {success && <p className="project-success">{success}</p>}

          <div className="project-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Anrejistreman..."
                : editingId
                  ? "Sove modifikasyon"
                  : "Ajoute eksperyans"}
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
            <h2>Eksperyans ki anrejistre</h2>
            <p>Tout eksperyans ki nan baz done a.</p>
          </div>
        </div>

        {loading ? (
          <p className="admin-subtitle">Ap chaje eksperyans yo...</p>
        ) : experiences.length === 0 ? (
          <p className="admin-subtitle">
            Pa gen eksperyans pou kounye a. Ajoute premye eksperyans ou.
          </p>
        ) : (
          <div className="admin-grid">
            {experiences.map((experience) => (
              <article className="admin-card" key={experience.id}>
                <div className="admin-card-top">
                  <div className="admin-card-icon orange">◷</div>
                  <span className="admin-count">
                    #{experience.sort_order}
                  </span>
                </div>

                <h3>{experience.position}</h3>
                <p>{experience.company}</p>

                {experience.description && (
                  <p style={{ marginTop: 12 }}>
                    {experience.description}
                  </p>
                )}

                <p style={{ marginTop: 12 }}>
                  {formatDate(experience.start_date)} —{" "}
                  {experience.is_current
                    ? "Kounye a"
                    : formatDate(experience.end_date)}
                </p>

                <p
                  style={{
                    marginTop: 12,
                    color: experience.published ? "#86efac" : "#fbbf24",
                    fontWeight: 700,
                  }}
                >
                  {experience.published ? "● Pibliye" : "● Kache"}
                </p>

                <div className="project-actions">
                  <button
                    type="button"
                    onClick={() => editExperience(experience)}
                  >
                    Modifye
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublished(experience)}
                  >
                    {experience.published ? "Kache" : "Pibliye"}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteExperience(experience.id)}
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
