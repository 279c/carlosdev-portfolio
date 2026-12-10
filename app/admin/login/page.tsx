
"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "../../../lib/supabase/client";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const supabase = createClient();

      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError || !data.user) {
        setError(
          loginError?.message || "Imèl oswa modpas la pa kòrèk."
        );
        setLoading(false);
        return;
      }

      if (data.user.app_metadata?.role !== "admin") {
        await supabase.auth.signOut();
        setError("Kont sa a pa gen otorizasyon administratè.");
        setLoading(false);
        return;
      }

      window.location.href = "/admin";
    } catch (err) {
      console.error("Admin login error:", err);
      setError("Yon erè rive pandan koneksyon an. Eseye ankò.");
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "grid",
        placeItems: "center",
        padding: "24px",
        background: "#080d18",
        color: "#f8fafc",
      }}
    >
      <section
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "36px",
          border: "1px solid #263247",
          borderRadius: "18px",
          background: "#111827",
          boxShadow: "0 24px 70px rgba(0,0,0,.35)",
        }}
      >
        <p
          style={{
            color: "#60a5fa",
            fontSize: "13px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
          }}
        >
          CarlosDev
        </p>

        <h1 style={{ fontSize: "30px", margin: "12px 0 8px" }}>
          Admin Login
        </h1>

        <p style={{ color: "#9ca3af", marginBottom: "28px" }}>
          Konekte pou antre nan dashboard administratè a.
        </p>

        <form
          onSubmit={handleSubmit}
          style={{ display: "grid", gap: "18px" }}
        >
          <label style={{ display: "grid", gap: "8px" }}>
            <span style={{ fontSize: "14px", fontWeight: 600 }}>
              Adrès imèl
            </span>

            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="admin@example.com"
              autoComplete="username"
              required
              maxLength={254}
              style={inputStyle}
            />
          </label>

          <label style={{ display: "grid", gap: "8px" }}>
            <span style={{ fontSize: "14px", fontWeight: 600 }}>
              Modpas
            </span>

            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Antre modpas ou"
              autoComplete="current-password"
              required
              style={inputStyle}
            />
          </label>

          {error && (
            <p
              role="alert"
              style={{
                color: "#fca5a5",
                background: "#451a1a",
                padding: "12px",
                borderRadius: "8px",
                fontSize: "14px",
                overflowWrap: "anywhere",
              }}
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            style={{
              border: 0,
              borderRadius: "9px",
              padding: "14px",
              background: loading ? "#475569" : "#2563eb",
              color: "#ffffff",
              fontWeight: 700,
              fontSize: "15px",
              cursor: loading ? "not-allowed" : "pointer",
            }}
          >
            {loading ? "Koneksyon an ap fèt..." : "Konekte"}
          </button>
        </form>
      </section>
    </main>
  );
}

const inputStyle = {
  width: "100%",
  boxSizing: "border-box" as const,
  padding: "13px 14px",
  border: "1px solid #374151",
  borderRadius: "9px",
  background: "#0b1220",
  color: "#ffffff",
  fontSize: "15px",
  outline: "none",
};
