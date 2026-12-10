
"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "../../../lib/supabase/client";

type ContactMessage = {
  id: string;
  name: string;
  email: string;
  message: string;
  status: string;
  created_at: string;
};

export default function MessagesPage() {
  const supabase = createClient();

  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedMessage, setSelectedMessage] =
    useState<ContactMessage | null>(null);

  const loadMessages = useCallback(async () => {
    setLoading(true);
    setError("");

    const { data, error } = await supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setError(error.message);
      setMessages([]);
    } else {
      setMessages(data || []);
    }

    setLoading(false);
  }, [supabase]);

  useEffect(() => {
    loadMessages();
  }, [loadMessages]);

  async function updateStatus(id: string, status: string) {
    const { error } = await supabase
      .from("contact_messages")
      .update({ status })
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    await loadMessages();

    setSelectedMessage((current) =>
      current?.id === id ? { ...current, status } : current
    );
  }

  async function deleteMessage(id: string) {
    const confirmed = window.confirm(
      "Èske ou sèten ou vle efase mesaj sa a?"
    );

    if (!confirmed) return;

    const { error } = await supabase
      .from("contact_messages")
      .delete()
      .eq("id", id);

    if (error) {
      setError(error.message);
      return;
    }

    setSelectedMessage(null);
    await loadMessages();
  }

  function formatDate(date: string) {
    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) {
      return "Dat pa disponib";
    }

    return new Intl.DateTimeFormat("fr-FR", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(parsed);
  }

  const newCount = messages.filter((m) => m.status === "new").length;
  const readCount = messages.filter((m) => m.status === "read").length;
  const repliedCount = messages.filter(
    (m) => m.status === "replied"
  ).length;

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">ADMINISTRATION</p>
          <h1>Messages</h1>
          <p className="admin-subtitle">
            Jere mesaj vizitè yo voye atravè fòm kontak la.
          </p>
        </div>

        <a href="/admin" className="admin-logout">
          Retounen Dashboard
        </a>
      </header>

      <section className="admin-grid">
        <article className="admin-card">
          <p className="admin-subtitle">Nouvo mesaj</p>
          <h2 className="admin-count">{newCount}</h2>
        </article>

        <article className="admin-card">
          <p className="admin-subtitle">Mesaj li</p>
          <h2 className="admin-count">{readCount}</h2>
        </article>

        <article className="admin-card">
          <p className="admin-subtitle">Mesaj reponn</p>
          <h2 className="admin-count">{repliedCount}</h2>
        </article>
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <h2>Tout mesaj yo</h2>
          <button
            type="button"
            className="admin-logout"
            onClick={loadMessages}
          >
            Rafrechi
          </button>
        </div>

        {error && <p className="project-error">{error}</p>}

        {loading ? (
          <p className="admin-subtitle">Ap chaje mesaj yo...</p>
        ) : messages.length === 0 ? (
          <p className="admin-subtitle">
            Pa gen mesaj pou kounye a.
          </p>
        ) : (
          <div style={{ display: "grid", gap: 16 }}>
            {messages.map((message) => (
              <article
                key={message.id}
                className="admin-card"
                style={{ gap: 12 }}
              >
                <div className="admin-card-top">
                  <div>
                    <h3>{message.name}</h3>
                    <p className="admin-subtitle">{message.email}</p>
                  </div>

                  <span className="admin-eyebrow">
                    {message.status === "new"
                      ? "NOUVO"
                      : message.status === "read"
                        ? "LI"
                        : message.status === "replied"
                          ? "REPONN"
                          : message.status.toUpperCase()}
                  </span>
                </div>

                <p style={{ whiteSpace: "pre-wrap" }}>
                  {message.message.length > 180
                    ? `${message.message.slice(0, 180)}...`
                    : message.message}
                </p>

                <p className="admin-subtitle">
                  {formatDate(message.created_at)}
                </p>

                <div
                  className="project-actions"
                  style={{ flexWrap: "wrap" }}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMessage(message);

                      if (message.status === "new") {
                        updateStatus(message.id, "read");
                      }
                    }}
                  >
                    Li mesaj
                  </button>

                  <a
                    href={`mailto:${message.email}?subject=${encodeURIComponent(
                      "Repons sou mesaj ou"
                    )}`}
                    className="admin-card-link"
                  >
                    Reponn pa imèl
                  </a>

                  <button
                    type="button"
                    onClick={() => updateStatus(message.id, "replied")}
                  >
                    Make kòm reponn
                  </button>

                  <button
                    type="button"
                    onClick={() => deleteMessage(message.id)}
                  >
                    Efase
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {selectedMessage && (
        <div
          role="presentation"
          onClick={() => setSelectedMessage(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1000,
            background: "rgba(0,0,0,0.75)",
            display: "grid",
            placeItems: "center",
            padding: 20,
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="message-title"
            onClick={(event) => event.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: 650,
              maxHeight: "85vh",
              overflowY: "auto",
              padding: 28,
              borderRadius: 16,
              background: "#101a2b",
              border: "1px solid #263750",
              color: "#f1f5f9",
            }}
          >
            <h2 id="message-title">{selectedMessage.name}</h2>

            <p className="admin-subtitle">
              {selectedMessage.email}
            </p>

            <p className="admin-subtitle">
              {formatDate(selectedMessage.created_at)}
            </p>

            <div
              style={{
                marginTop: 24,
                marginBottom: 24,
                whiteSpace: "pre-wrap",
                lineHeight: 1.8,
              }}
            >
              {selectedMessage.message}
            </div>

            <div className="project-actions">
              <a
                className="admin-card-link"
                href={`mailto:${selectedMessage.email}`}
              >
                Reponn pa imèl
              </a>

              <button
                type="button"
                onClick={() => setSelectedMessage(null)}
              >
                Fèmen
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
