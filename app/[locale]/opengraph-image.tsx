import { ImageResponse } from "next/og";
import { getContent, isLocale, locales } from "@/content";
import { profile } from "@/content/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Nistrean Daniel · React Native Developer";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OgImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getContent(isLocale(locale) ? locale : "en");
  const rows = [
    [t.profile.rows.location, t.profile.values.location],
    [t.profile.rows.work, t.profile.values.work],
    [t.profile.rows.availability, t.profile.values.availability],
  ];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: 80,
          background: "#f2f2f7",
          color: "#000",
        }}
      >
        <div
          style={{
            width: 220,
            height: 220,
            borderRadius: 999,
            background: "linear-gradient(180deg, #a5a5ab, #86868b)",
            color: "#fff",
            fontSize: 92,
            fontWeight: 600,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {profile.initials}
        </div>
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 72, fontWeight: 700, letterSpacing: -2, display: "flex" }}>{profile.name}</div>
          <div style={{ fontSize: 34, color: "rgba(60,60,67,0.62)", marginTop: 6, display: "flex" }}>
            {t.profile.role}
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginTop: 36, background: "#fff", borderRadius: 20 }}>
            {rows.map(([label, value], i) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "18px 28px",
                  fontSize: 28,
                  borderTop: i ? "1px solid rgba(60,60,67,0.18)" : "none",
                }}
              >
                <span>{label}</span>
                <span style={{ color: "rgba(60,60,67,0.62)" }}>{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
