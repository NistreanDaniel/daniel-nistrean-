import { FileDown, Mail } from "lucide-react";
import type { CvContent } from "@/content/types";
import { profile } from "@/content/profile";
import { LinkedinIcon } from "./icons";
import { Avatar, Cell, Group, Row, Screen } from "./ios";

/** Contact-card header, like the iOS Contacts app. */
export function Profile({ t, stats, about }: { t: CvContent["profile"]; stats: CvContent["stats"]; about: CvContent["about"] }) {
  const actions = [
    { label: t.actions.email, href: `mailto:${profile.email}`, icon: <Mail className="h-[22px] w-[22px]" /> },
    { label: t.actions.linkedin, href: profile.linkedin, external: true, icon: <LinkedinIcon className="h-5 w-5" /> },
    { label: t.actions.cv, href: profile.cvUrl, download: true, icon: <FileDown className="h-[22px] w-[22px]" /> },
  ];

  return (
    <Screen id="profile">
      <div className="flex flex-col items-center px-4 pt-6 text-center lg:pt-4">
        <Avatar size={96} />
        <h1 className="mt-4 text-[34px] leading-tight font-bold tracking-tight sm:text-[40px]">{profile.name}</h1>
        <p className="mt-1 text-[17px] text-secondary">
          {t.role} · {t.focus}
        </p>

        <div className="mt-6 grid w-full max-w-md grid-cols-3 gap-2">
          {actions.map((a) => (
            <a
              key={a.label}
              href={a.href}
              target={a.external ? "_blank" : undefined}
              rel={a.external ? "noopener noreferrer" : undefined}
              download={a.download || undefined}
              className="press flex flex-col items-center gap-1 rounded-[10px] bg-cell py-2.5 text-tint active:bg-cell-pressed hover:bg-cell-pressed/60"
            >
              {a.icon}
              <span className="text-[11px] font-medium">{a.label}</span>
            </a>
          ))}
        </div>
      </div>

      <Group header={t.infoHeader}>
        <Row label={t.rows.location} value={t.values.location} />
        <Row label={t.rows.work} value={t.values.work} />
        <Row
          label={t.rows.availability}
          value={
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-green" aria-hidden />
              {t.values.availability}
            </span>
          }
        />
        <Row label={t.rows.email} value={<span className="text-tint">{profile.email}</span>} href={`mailto:${profile.email}`} />
        <Row label={t.rows.linkedin} value={<span className="text-tint">daniel-nistrean</span>} href={profile.linkedin} external />
        {profile.phone && <Row label="Phone" value={<span className="text-tint">{profile.phone}</span>} href={`tel:${profile.phone.replace(/\s/g, "")}`} />}
      </Group>

      <Group header={t.glanceHeader}>
        {stats.map((s) => (
          <Row key={s.label} label={s.label} value={<span className="font-medium text-label tabular-nums">{s.value}</span>} />
        ))}
      </Group>

      <Group header={t.aboutHeader}>
        <Cell className="space-y-3 text-[17px] leading-relaxed">
          {about.paragraphs.map((p, i) => (
            <p key={p} className={i === 0 ? "" : "text-secondary"}>
              {p}
            </p>
          ))}
        </Cell>
      </Group>
    </Screen>
  );
}
