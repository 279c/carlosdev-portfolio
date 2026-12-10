
"use client";

import {
  useCallback,
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/client";

type Testimonial = {
  id: string;
  client_name: string;
  client_role: string | null;
  content: string;
  avatar_url: string | null;
  published: boolean;
  sort_order: number;
  created_at: string;
};

type TestimonialForm = {
  client_name: string;
  client_role: string;
  content: string;
  avatar_url: string;
  published: boolean;
  sort_order: number;
};

const emptyForm: TestimonialForm = {
  client_name: "",
  client_role: "",
  content: "",
  avatar_url: "",
  published: false,
  sort_order: 0,
};

export default function AdminTestimonialsPage() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [form, setForm] = useState<TestimonialForm>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadTestimonials = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error: fetchError } = await supabase
        .from("testimonials")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false });

      if (fetchError) throw fetchError;

      setTestimonials((data ?? []) as Testimonial[]);
    } catch (err) {
      console.error("Load testimonials error:", err);
      setError(
        "Nou pa kapab chaje temwayaj yo. Verifye koneksyon an."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadTestimonials();
  }, [loadTestimonials]);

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

  function editTestimonial(testimonial: Testimonial) {
    setEditingId(testimonial.id);

    setForm({
      client_name: testimonial.client_name,
      client_role: testimonial.client_role ?? "",
      content: testimonial.content,
      avatar_url: testimonial.avatar_url ?? "",
      published: testimonial.published,
      sort_order: testimonial.sort_order ?? 0,
    });

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const payload = {
        client_name: form.client_name.trim(),
        client_role: form.client_role.trim() || null,
        content: form.content.trim(),
        avatar_url: form.avatar_url.trim() || null,
        published: form.published,
        sort_order: form.sort_order,
      };

      if (!payload.client_name || !payload.content) {
        setError(
          "Tanpri antre non kliyan an ak mesaj temwayaj la."
        );
        return;
      }

      const result = editingId
        ? await supabase
            .from("testimonials")
            .update(payload)
            .eq("id", editingId)
        : await supabase
            .from("testimonials")
            .insert(payload);

      if (result.error) throw result.error;

      const message = editingId
        ? "Temwayaj la modifye avèk siksè."
        : "Nouvo temwayaj la ajoute avèk siksè.";

      resetForm();
      await loadTestimonials();
      setSuccess(message);
    } catch (err) {
      console.error("Save testimonial error:", err);
      setError(
        "Gen yon pwoblèm pandan anrejistreman temwayaj la."
      );
    } finally {
      setSaving(false);
    }
  }

  async function deleteTestimonial(id: string) {
    const confirmed = window.confirm(
      "Èske ou sèten ou vle efase temwayaj sa a?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: deleteError } = await supabase
        .from("testimonials")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      if (editingId === id) {
        resetForm();
      }

      await loadTestimonials();
      setSuccess("Temwayaj la efase avèk siksè.");
    } catch (err) {
      console.error("Delete testimonial error:", err);
      setError("Nou pa kapab efase temwayaj sa a.");
    }
  }

  async function togglePublished(testimonial: Testimonial) {
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("testimonials")
        .update({
          published: !testimonial.published,
        })
        .eq("id", testimonial.id);

      if (updateError) throw updateError;

      await loadTestimonials();

      setSuccess(
        testimonial.published
          ? "Temwayaj la kache sou sit la."
          : "Temwayaj la pibliye sou sit la."
      );
    } catch (err) {
      console.error("Toggle testimonial error:", err);
      setError(
        "Nou pa kapab chanje estati piblikasyon an."
      );
    }
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">
            CARLOSDEV / ADMINISTRATION
          </p>

          <h1>Jesyon temwayaj</h1>

          <p className="admin-subtitle">
            Ajoute, modifye, pibliye oswa efase temwayaj kliyan ou yo.
          </p>
        </div>

        <Link href="/admin" className="admin-logout">
          ← Retounen nan dashboard
        </Link>
      </header>

      {error && (
        <div className="project-error" role="alert">
          {error}
        </div>
      )}

      {success && (
        <div className="project-success" role="status">
          {success}
        </div>
      )}

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>
              {editingId
                ? "Modifye temwayaj"
                : "Ajoute yon temwayaj"}
            </h2>

            <p>
              Ranpli enfòmasyon kliyan an ak mesaj li.
            </p>
          </div>
        </div>

        <form
          className="admin-card"
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(240px, 1fr))",
              gap: "20px",
            }}
          >
            <label className="project-field">
              Non kliyan an *
              <input
                type="text"
                name="client_name"
                value={form.client_name}
                onChange={handleChange}
                placeholder="Egzanp: Jean Pierre"
                required
              />
            </label>

            <label className="project-field">
              Fonksyon oswa pwofesyon
              <input
                type="text"
                name="client_role"
                value={form.client_role}
                onChange={handleChange}
                placeholder="Egzanp: Entrepreneur"
              />
            </label>

            <label className="project-field">
              URL foto kliyan an
              <input
                type="url"
                name="avatar_url"
                value={form.avatar_url}
                onChange={handleChange}
                placeholder="https://example.com/photo.jpg"
              />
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
          </div>

          <label className="project-field">
            Mesaj temwayaj la *
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Ekri mesaj kliyan an isit la..."
              rows={5}
              required
            />
          </label>

          <label className="project-checkbox">
            <input
              type="checkbox"
              name="published"
              checked={form.published}
              onChange={handleChange}
            />
            Pibliye temwayaj sa a sou sit la
          </label>

          <div className="project-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Anrejistreman..."
                : editingId
                  ? "Anrejistre modifikasyon"
                  : "Ajoute temwayaj"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                disabled={saving}
              >
                Anile modifikasyon
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>Tout temwayaj yo</h2>
            <p>
              {testimonials.length} temwayaj anrejistre.
            </p>
          </div>
        </div>

        {loading ? (
          <p className="admin-subtitle">
            Ap chaje temwayaj yo...
          </p>
        ) : testimonials.length === 0 ? (
          <div className="admin-card">
            <h3>Pa gen temwayaj pou kounye a.</h3>
            <p>
              Sèvi ak fòm ki anlè a pou ajoute premye temwayaj ou.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.id}
                className="admin-card"
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    marginBottom: "18px",
                  }}
                >
                  {testimonial.avatar_url ? (
                    <img
                      src={testimonial.avatar_url}
                      alt={testimonial.client_name}
                      style={{
                        width: "58px",
                        height: "58px",
                        borderRadius: "50%",
                        objectFit: "cover",
                        border: "2px solid #38bdf8",
                      }}
                    />
                  ) : (
                    <div
                      style={{
                        width: "58px",
                        height: "58px",
                        flexShrink: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        background: "#1e3a5f",
                        color: "#7dd3fc",
                        fontSize: "20px",
                        fontWeight: 800,
                      }}
                    >
                      {testimonial.client_name
                        .charAt(0)
                        .toUpperCase()}
                    </div>
                  )}

                  <div style={{ minWidth: 0 }}>
                    <h3
                      style={{
                        margin: 0,
                        color: "#f8fafc",
                        fontSize: "17px",
                        overflowWrap: "anywhere",
                      }}
                    >
                      {testimonial.client_name}
                    </h3>

                    <p
                      style={{
                        margin: "5px 0 0",
                        color: "#94a3b8",
                        fontSize: "13px",
                      }}
                    >
                      {testimonial.client_role ||
                        "Pa gen fonksyon presize"}
                    </p>
                  </div>
                </div>

                <p
                  style={{
                    color: "#cbd5e1",
                    fontSize: "14px",
                    lineHeight: 1.8,
                    whiteSpace: "pre-wrap",
                    overflowWrap: "anywhere",
                  }}
                >
                  “{testimonial.content}”
                </p>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "10px",
                    marginTop: "18px",
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      color: testimonial.published
                        ? "#86efac"
                        : "#fbbf24",
                      fontSize: "12px",
                      fontWeight: 750,
                    }}
                  >
                    {testimonial.published
                      ? "● Pibliye"
                      : "● Kache"}
                  </span>

                  <span
                    style={{
                      color: "#94a3b8",
                      fontSize: "12px",
                    }}
                  >
                    Lòd: {testimonial.sort_order}
                  </span>
                </div>

                <div className="project-actions">
                  <button
                    type="button"
                    onClick={() => editTestimonial(testimonial)}
                  >
                    Modifye
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublished(testimonial)}
                  >
                    {testimonial.published
                      ? "Kache"
                      : "Pibliye"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      deleteTestimonial(testimonial.id)
                    }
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
