import { FileDown, GraduationCap, Mail } from "lucide-react";
import type { CvContent } from "@/content/types";
import { profile } from "@/content/profile";
import { LinkedinIcon } from "./icons";
import { Cell, Group, IconTile, Row, Screen } from "./ios";

export function Skills({ t }: { t: CvContent["skills"] }) {
  return (
    <Screen id="skills" title={t.title}>
      <Group>
        {t.groups.map((g) => (
          <Cell key={g.name}>
            <h3 className="text-[17px] font-semibold">{g.name}</h3>
            <p className="mt-0.5 text-[15px] leading-relaxed text-secondary">{g.items.join(" · ")}</p>
          </Cell>
        ))}
      </Group>
    </Screen>
  );
}

export function Education({ t, langs }: { t: CvContent["education"]; langs: CvContent["languages"] }) {
  return (
    <Screen id="education" title={t.title}>
      <Group footer={`${t.note} ${t.coursework}`}>
        <div className="flex items-start gap-3 px-4 py-3" style={{ "--inset": "16px" } as React.CSSProperties}>
          <span className="mt-0.5">
            <IconTile icon={GraduationCap} color="#34C759" size="md" />
          </span>
          <div className="min-w-0">
            <h3 className="text-[17px] leading-snug font-semibold">{t.school}</h3>
            <p className="text-[15px] text-secondary">{t.degree}</p>
            <p className="text-[15px] text-secondary tabular-nums">{t.period}</p>
          </div>
        </div>
        <Cell>
          <h4 className="text-[13px] font-semibold tracking-wide text-secondary uppercase">{t.projectLabel}</h4>
          <p className="mt-1 text-[15px] leading-relaxed">{t.project}</p>
        </Cell>
      </Group>

      <Group header={langs.title}>
        {langs.items.map((l) => (
          <Row key={l.name} label={l.name} value={l.level} />
        ))}
      </Group>
    </Screen>
  );
}

export function Contact({ t }: { t: CvContent["contact"] }) {
  return (
    <Screen id="contact" title={t.title} subtitle={t.text}>
      <Group footer={t.footer}>
        <Row
          tint
          href={`mailto:${profile.email}`}
          icon={<IconTile icon={Mail} color="#007AFF" />}
          label={t.email}
          value={profile.email}
        />
        <Row
          tint
          external
          href={profile.linkedin}
          icon={<IconTile icon={LinkedinIcon} color="#0A66C2" />}
          label={t.linkedin}
        />
        <Row
          tint
          download
          href={profile.cvUrl}
          icon={<IconTile icon={FileDown} color="#FF3B30" />}
          label={t.downloadCv}
        />
      </Group>
    </Screen>
  );
}
