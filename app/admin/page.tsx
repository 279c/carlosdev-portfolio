
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import LogoutButton from "./logout-button";

export const dynamic = "force-dynamic";

type DailyVisit = {
  date: string;
  visits: number;
};

type AnalyticsRow = {
  total_visits: number;
  unique_visitors: number;
  visits_today: number;
  daily_visits: DailyVisit[];
};

const numberFormat = new Intl.NumberFormat("fr-FR");

function formatDay(date: string) {
  const parsed = new Date(`${date}T12:00:00`);

  if (Number.isNaN(parsed.getTime())) {
    return date;
  }

  return new Intl.DateTimeFormat("fr-FR", {
    weekday: "short",
    day: "numeric",
  }).format(parsed);
}

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user || user.app_metadata?.role !== "admin") {
    redirect("/admin/login");
  }

  const [
    projects,
    skills,
    services,
    experiences,
    testimonials,
    messages,
    analyticsResult,
  ] = await Promise.all([
    supabase.from("projects").select("*", { count: "exact", head: true }),
    supabase.from("skills").select("*", { count: "exact", head: true }),
    supabase.from("services").select("*", { count: "exact", head: true }),
    supabase.from("experiences").select("*", { count: "exact", head: true }),
    supabase.from("testimonials").select("*", { count: "exact", head: true }),
    supabase.from("contact_messages").select("*", { count: "exact", head: true }),
    supabase.rpc("get_site_analytics"),
  ]);

  const analytics = (
    Array.isArray(analyticsResult.data)
      ? analyticsResult.data[0]
      : null
  ) as AnalyticsRow | null;

  const dailyVisits = Array.isArray(analytics?.daily_visits)
    ? analytics.daily_visits
    : [];

  const maxDailyVisits = Math.max(
    1,
    ...dailyVisits.map((day) => Number(day.visits) || 0)
  );

  const sections = [
    {
      title: "Pwojè",
      description: "Jere pwojè portfolio ou yo.",
      count: projects.count,
      href: "/admin/projects",
      icon: "▣",
      color: "blue",
    },
    {
      title: "Konpetans",
      description: "Jere teknoloji ak konpetans ou.",
      count: skills.count,
      href: "/admin/skills",
      icon: "⌘",
      color: "purple",
    },
    {
      title: "Sèvis",
      description: "Jere sèvis ou ofri yo.",
      count: services.count,
      href: "/admin/services",
      icon: "✦",
      color: "cyan",
    },
    {
      title: "Eksperyans",
      description: "Jere eksperyans travay ou.",
      count: experiences.count,
      href: "/admin/experiences",
      icon: "◷",
      color: "orange",
    },
    {
      title: "Temwayaj",
      description: "Jere temwayaj kliyan yo.",
      count: testimonials.count,
      href: "/admin/testimonials",
      icon: "❝",
      color: "green",
    },
    {
      title: "Mesaj",
      description: "Konsilte mesaj vizitè yo.",
      count: messages.count,
      href: "/admin/messages",
      icon: "✉",
      color: "pink",
    },
  ];

  return (
    <main className="admin-dashboard">
      <header className="admin-header">
        <div>
          <p className="admin-eyebrow">CARLOSDEV / ADMINISTRATION</p>
          <h1>Dashboard</h1>
          <p className="admin-subtitle">
            Byenveni nan espas administrasyon portfolio ou a.
          </p>
        </div>

        <LogoutButton />
      </header>

      <section className="admin-welcome">
        <div className="admin-welcome-info">
          <span className="admin-welcome-label">
            ESPAS ADMINISTRATÈ
          </span>
          <h2>Kont administratè</h2>
          <p>{user.email}</p>
        </div>

        <span className="admin-status">
          <span className="admin-status-dot" />
          Admin verifye
        </span>
      </section>

      <section className="admin-section analytics-section">
        <div className="admin-section-heading">
          <div>
            <p className="admin-section-label">AKTIVITE SIT LA</p>
            <h2>Estatistik vizitè</h2>
            <p>
              Swiv kantite moun k ap vizite portfolio CarlosDev la.
            </p>
          </div>
        </div>

        {analyticsResult.error ? (
          <div className="project-error">
            Nou pa kapab chaje estatistik yo kounye a.
            <br />
            {analyticsResult.error.message}
          </div>
        ) : analytics ? (
          <>
            <div className="analytics-grid">
              <article className="analytics-card analytics-card-main">
                <div className="analytics-card-heading">
                  <span className="analytics-icon">◉</span>
                  <span className="analytics-label">Total vizit</span>
                </div>
                <strong className="analytics-number">
                  {numberFormat.format(Number(analytics.total_visits) || 0)}
                </strong>
                <span className="analytics-description">
                  Tout vizit ki anrejistre sou sit la
                </span>
              </article>

              <article className="analytics-card">
                <div className="analytics-card-heading">
                  <span className="analytics-icon">♙</span>
                  <span className="analytics-label">Vizitè inik estime</span>
                </div>
                <strong className="analytics-number">
                  {numberFormat.format(Number(analytics.unique_visitors) || 0)}
                </strong>
                <span className="analytics-description">
                  Navigatè diferan estime
                </span>
              </article>

              <article className="analytics-card">
                <div className="analytics-card-heading">
                  <span className="analytics-icon">↗</span>
                  <span className="analytics-label">Vizit jodi a</span>
                </div>
                <strong className="analytics-number">
                  {numberFormat.format(Number(analytics.visits_today) || 0)}
                </strong>
                <span className="analytics-description">
                  Vizit depi kòmansman jounen an
                </span>
              </article>
            </div>

            <div className="analytics-chart-card">
              <div className="analytics-chart-heading">
                <div>
                  <h3>Vizit pandan 7 dènye jou yo</h3>
                  <p>Chak ba reprezante kantite vizit nan yon jounen.</p>
                </div>
                <span className="analytics-chart-total">
                  {numberFormat.format(
                    dailyVisits.reduce(
                      (total, day) => total + (Number(day.visits) || 0),
                      0
                    )
                  )}{" "}
                  vizit
                </span>
              </div>

              <div className="analytics-chart">
                {dailyVisits.map((day) => {
                  const visits = Number(day.visits) || 0;
                  const height = Math.max(
                    visits > 0 ? 7 : 2,
                    (visits / maxDailyVisits) * 100
                  );

                  return (
                    <div className="analytics-bar-column" key={day.date}>
                      <span className="analytics-bar-value">
                        {numberFormat.format(visits)}
                      </span>
                      <div className="analytics-bar-track">
                        <div
                          className="analytics-bar"
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="analytics-bar-date">
                        {formatDay(day.date)}
                      </span>
                    </div>
                  );
                })}
              </div>

              {dailyVisits.length === 0 && (
                <p className="analytics-empty">
                  Pa gen done pou peryòd sa a.
                </p>
              )}
            </div>

            <p className="analytics-note">
              Estatistik yo baze sou vizit ki anrejistre depi sistèm nan
              aktive. Yon vizitè inik se yon estimasyon ki baze sou
              id anonim navigatè a.
            </p>
          </>
        ) : (
          <div className="analytics-empty">
            Pa gen done estatistik ki disponib pou kounye a.
          </div>
        )}
      </section>

      <section className="admin-section">
        <div className="admin-section-heading">
          <div>
            <p className="admin-section-label">JESYON SIT LA</p>
            <h2>Jesyon portfolio</h2>
            <p>Chwazi yon seksyon pou jere kontni sit ou a.</p>
          </div>
        </div>

        <div className="admin-grid">
          {sections.map((section) => (
            <Link
              href={section.href}
              className="admin-card"
              key={section.title}
            >
              <div className="admin-card-top">
                <div className={`admin-card-icon ${section.color}`}>
                  {section.icon}
                </div>

                <span className="admin-count">
                  {section.count ?? "—"}
                </span>
              </div>

              <h3>{section.title}</h3>
              <p>{section.description}</p>

              <span className="admin-card-link">
                Louvri seksyon
                <span
                  className="admin-card-link-icon"
                  aria-hidden="true"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M7 17 17 7" />
                    <path d="M8 7h9v9" />
                  </svg>
                </span>
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
