import { AudioWaveform, Car, House } from "lucide-react";
import Image from "next/image";
import type { CvContent, Project } from "@/content/types";
import { getScreenshots } from "@/lib/screenshots";
import { Cell, Group, Screen } from "./ios";
import { ScreenshotGallery } from "./ScreenshotGallery";

const ICONS = { house: House, car: Car, waveform: AudioWaveform } satisfies Record<Project["icon"], unknown>;

/** App icon: squircle with the app's accent colour. */
function AppIcon({ project, size }: { project: Project; size: number }) {
  if (project.iconImage)
    return (
      <Image
        src={project.iconImage}
        alt=""
        width={size}
        height={size}
        className="shrink-0 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]"
        style={{ borderRadius: size * 0.225 }}
      />
    );
  const Icon = ICONS[project.icon];
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center text-white shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.08)]"
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.225,
        background: `linear-gradient(180deg, color-mix(in srgb, ${project.accent} 82%, white), ${project.accent})`,
      }}
    >
      <Icon style={{ width: size * 0.52, height: size * 0.52 }} strokeWidth={1.8} />
    </span>
  );
}

/** Each project rendered like an App Store product page. */
export function Projects({ t }: { t: CvContent["projects"] }) {
  return (
    <Screen id="projects" title={t.title} subtitle={t.subtitle}>
      {t.items.map((p) => (
        <Group key={p.slug}>
          {/* Header */}
          <div className="flex items-center gap-4 px-4 py-4">
            <AppIcon project={p} size={88} />
            <div className="min-w-0 flex-1">
              <h3 className="text-[22px] leading-tight font-bold tracking-tight">{p.name}</h3>
              <p className="mt-0.5 text-[15px] text-secondary">{p.tagline}</p>
              <span className="mt-2.5 inline-block rounded-full bg-fill px-4 py-1 text-[13px] font-bold tracking-wide text-tint uppercase">
                {p.status}
              </span>
            </div>
          </div>

          {/* Info strip */}
          <div
            className="no-scrollbar flex overflow-x-auto py-3"
            style={{ "--inset": "16px" } as React.CSSProperties}
          >
            {p.facts.map((f, i) => (
              <div
                key={f.label}
                className={`flex min-w-[96px] flex-1 flex-col items-center px-3 text-center ${i > 0 ? "border-l border-sep" : ""}`}
              >
                <span className="text-[11px] font-semibold tracking-wide text-tertiary uppercase">{f.label}</span>
                <span className="mt-0.5 text-[20px] font-bold text-secondary">{f.value}</span>
                {f.note && <span className="text-[11px] text-tertiary">{f.note}</span>}
              </div>
            ))}
          </div>

          {/* Screenshots */}
          <div className="py-4">
            <h4 className="mb-3 px-4 text-[20px] font-bold tracking-tight">{t.previewLabel}</h4>
            <ScreenshotGallery
              images={getScreenshots(p.slug)}
              name={p.name}
              accent={p.accent}
              emptyLabel={t.screenshotsSoon}
              labels={t.gallery}
              placeholderIcon={<AppIcon project={p} size={44} />}
            />
          </div>

          {/* Description + features */}
          <Cell className="py-4">
            <p className="text-[15px] leading-relaxed">{p.description}</p>
            <h4 className="mt-5 text-[20px] font-bold tracking-tight">{t.featuresLabel}</h4>
            <ul className="mt-2 space-y-1.5 text-[15px] leading-relaxed">
              {p.highlights.map((h) => (
                <li key={h} className="flex gap-2.5">
                  <span aria-hidden className="mt-[9px] h-[5px] w-[5px] shrink-0 rounded-full" style={{ background: p.accent }} />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[13px] leading-snug text-secondary">
              <span className="font-semibold">{t.stackLabel}:</span> {p.stack.join(", ")}
            </p>
          </Cell>
        </Group>
      ))}
    </Screen>
  );
}
