
"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { createClient } from "../../../lib/supabase/client";

type Service = {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  published: boolean;
  sort_order: number;
};

const emptyForm = {
  title: "",
  description: "",
  icon: "",
  published: false,
  sort_order: 0,
};

export default function AdminServicesPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadServices = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const supabase = createClient();

      const { data, error: fetchError } = await supabase
        .from("services")
        .select("*")
        .order("sort_order", { ascending: true });

      if (fetchError) throw fetchError;

      setServices((data ?? []) as Service[]);
    } catch (err) {
      console.error("Load services error:", err);
      setError("Nou pa kapab chaje sèvis yo. Verifye koneksyon an.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadServices();
  }, [loadServices]);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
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

  function editService(service: Service) {
    setEditingId(service.id);
    setForm({
      title: service.title,
      description: service.description,
      icon: service.icon ?? "",
      published: service.published,
      sort_order: service.sort_order ?? 0,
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
      const supabase = createClient();

      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        icon: form.icon.trim() || null,
        published: form.published,
        sort_order: form.sort_order,
      };

      if (!payload.title || !payload.description) {
        setError("Tanpri ranpli tit ak deskripsyon sèvis la.");
        return;
      }

      const result = editingId
        ? await supabase
            .from("services")
            .update(payload)
            .eq("id", editingId)
        : await supabase.from("services").insert(payload);

      if (result.error) throw result.error;

      setSuccess(
        editingId
          ? "Sèvis la modifye avèk siksè."
          : "Nouvo sèvis la ajoute avèk siksè."
      );

      resetForm();
      setSuccess(
        editingId
          ? "Sèvis la modifye avèk siksè."
          : "Nouvo sèvis la ajoute avèk siksè."
      );

      await loadServices();
    } catch (err) {
      console.error("Save service error:", err);
      setError("Gen yon pwoblèm pandan anrejistreman sèvis la.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteService(id: string) {
    const confirmed = window.confirm(
      "Èske ou sèten ou vle efase sèvis sa a?"
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: deleteError } = await supabase
        .from("services")
        .delete()
        .eq("id", id);

      if (deleteError) throw deleteError;

      setSuccess("Sèvis la efase avèk siksè.");

      if (editingId === id) resetForm();

      await loadServices();
      setSuccess("Sèvis la efase avèk siksè.");
    } catch (err) {
      console.error("Delete service error:", err);
      setError("Nou pa kapab efase sèvis sa a.");
    }
  }

  async function togglePublished(service: Service) {
    setError("");
    setSuccess("");

    try {
      const supabase = createClient();

      const { error: updateError } = await supabase
        .from("services")
        .update({ published: !service.published })
        .eq("id", service.id);

      if (updateError) throw updateError;

      await loadServices();
      setSuccess(
        service.published
          ? "Sèvis la kache sou sit la."
          : "Sèvis la pibliye sou sit la."
      );
    } catch (err) {
      console.error("Toggle service error:", err);
      setError("Nou pa kapab chanje estati piblikasyon an.");
    }
  }

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">CARLOSDEV / ADMINISTRATION</p>
          <h1>Jesyon sèvis</h1>
          <p className="admin-subtitle">
            Ajoute, modifye, pibliye oswa efase sèvis ou yo.
          </p>
        </div>

        <Link href="/admin" className="admin-logout">
          ← Retounen Dashboard
        </Link>
      </header>

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <h2>{editingId ? "Modifye sèvis" : "Ajoute yon sèvis"}</h2>
            <p>Ranpli enfòmasyon sèvis ou vle prezante a.</p>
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
            Tit sèvis la
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Egzanp: Devlopman sit entènèt"
              required
              maxLength={120}
            />
          </label>

          <label className="project-field">
            Deskripsyon
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Dekri sèvis ou ofri a..."
              required
              maxLength={2000}
            />
          </label>

          <label className="project-field">
            Ikòn (opsyonèl)
            <input
              name="icon"
              value={form.icon}
              onChange={handleChange}
              placeholder="Egzanp: code, monitor, palette"
              maxLength={80}
            />
          </label>

          <label className="project-field">
            Lòd afichaj
            <input
              name="sort_order"
              type="number"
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
            Pibliye sèvis sa a sou sit la
          </label>

          {error && <p className="project-error">{error}</p>}
          {success && <p className="project-success">{success}</p>}

          <div className="project-actions">
            <button type="submit" disabled={saving}>
              {saving
                ? "Anrejistreman..."
                : editingId
                  ? "Sove modifikasyon"
                  : "Ajoute sèvis"}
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
            <h2>Sèvis ki anrejistre</h2>
            <p>Tout sèvis ki nan baz done a.</p>
          </div>
        </div>

        {loading ? (
          <p className="admin-subtitle">Ap chaje sèvis yo...</p>
        ) : services.length === 0 ? (
          <p className="admin-subtitle">
            Pa gen sèvis pou kounye a. Ajoute premye sèvis ou a.
          </p>
        ) : (
          <div className="admin-grid">
            {services.map((service) => (
              <article className="admin-card" key={service.id}>
                <div className="admin-card-top">
                  <div className="admin-card-icon cyan">
                    {service.icon || "✦"}
                  </div>

                  <span className="admin-count">
                    #{service.sort_order}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <p
                  style={{
                    marginTop: 14,
                    color: service.published ? "#86efac" : "#fbbf24",
                    fontWeight: 700,
                  }}
                >
                  {service.published ? "● Pibliye" : "● Kache"}
                </p>

                <div className="project-actions">
                  <button
                    type="button"
                    onClick={() => editService(service)}
                  >
                    Modifye
                  </button>

                  <button
                    type="button"
                    onClick={() => togglePublished(service)}
                  >
                    {service.published ? "Kache" : "Pibliye"}
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteService(service.id)}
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
