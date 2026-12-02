import type { CvContent, Role } from "@/content/types";
import { Disclosure } from "./Disclosure";
import { Cell, Group, Screen } from "./ios";

const VISIBLE = 3;

function Bullets({ items }: { items: Role["bullets"] }) {
  return (
    <ul className="space-y-3.5">
      {items.map((b) => (
        <li key={b.title} className="max-w-[65ch]">
          <p className="text-[17px] leading-snug font-semibold">{b.title}</p>
          <p className="mt-0.5 text-[15px] leading-relaxed text-secondary">{b.detail}</p>
        </li>
      ))}
    </ul>
  );
}

export function Experience({ t }: { t: CvContent["experience"] }) {
  return (
    <Screen id="experience" title={t.title} subtitle={t.subtitle}>
      {t.jobs.map((job) => (
        <Group key={job.company} header={job.meta}>
          <div className="px-4 py-3.5" style={{ "--inset": "16px" } as React.CSSProperties}>
            <div className="flex items-center gap-3">
              <span
                aria-hidden
                className="grid h-10 w-10 shrink-0 place-items-center rounded-[10px] text-[17px] font-bold text-white"
                style={{ background: job.color }}
              >
                {job.company[0]}
              </span>
              <div className="min-w-0">
                <h3 className="text-[20px] leading-tight font-semibold">{job.company}</h3>
                {job.roles.length === 1 && <p className="text-[15px] text-secondary">{job.roles[0].title}</p>}
              </div>
            </div>
            <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed">{job.summary}</p>
          </div>

          {job.roles.map((role) => {
            // Never hide a single bullet behind "Show 1 more".
            const collapse = role.bullets.length > VISIBLE + 1;
            const shown = collapse ? role.bullets.slice(0, VISIBLE) : role.bullets;
            const hidden = collapse ? role.bullets.slice(VISIBLE) : [];
            return (
              <Cell key={role.title + role.period} className="py-4">
                {job.roles.length > 1 && (
                  <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3">
                    <h4 className="text-[13px] font-semibold tracking-wide text-secondary uppercase">{role.title}</h4>
                    <span className="text-[13px] text-secondary tabular-nums">{role.period}</span>
                  </div>
                )}
                <Bullets items={shown} />
                {hidden.length > 0 && (
                  <Disclosure moreLabel={t.showMore.replace("{n}", String(hidden.length))} lessLabel={t.showLess}>
                    <div className="pt-3.5">
                      <Bullets items={hidden} />
                    </div>
                  </Disclosure>
                )}
                {role.stack && (
                  <p className="mt-3 text-[13px] leading-snug text-secondary">
                    <span className="font-semibold">{t.stackLabel}:</span> {role.stack.join(", ")}
                  </p>
                )}
              </Cell>
            );
          })}
        </Group>
      ))}
    </Screen>
  );
}
