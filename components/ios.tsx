import { ChevronRight } from "lucide-react";
import type { ComponentType, ReactNode } from "react";
import { profile } from "@/content/profile";

type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

/** A "screen" of the page: large title + grouped lists, like a pushed iOS view. */
export function Screen({
  id,
  title,
  subtitle,
  children,
}: {
  id: string;
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="pt-10 lg:pt-14">
      {title && (
        <header className="mb-5">
          <h2 className="text-[34px] leading-tight font-bold tracking-tight">{title}</h2>
          {subtitle && <p className="mt-1 text-[15px] text-secondary">{subtitle}</p>}
        </header>
      )}
      <div className="space-y-8">{children}</div>
    </section>
  );
}

/** Inset grouped table section. */
export function Group({
  header,
  footer,
  children,
  className = "",
}: {
  header?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div>
      {header && (
        <h3 className="px-4 pb-1.5 text-[13px] tracking-wide text-secondary uppercase">{header}</h3>
      )}
      <div className={`cells overflow-hidden rounded-[10px] bg-cell ${className}`}>{children}</div>
      {footer && <p className="px-4 pt-1.5 text-[13px] leading-snug text-secondary">{footer}</p>}
    </div>
  );
}

/** Settings-style coloured icon tile. */
export function IconTile({
  icon: Icon,
  color,
  size = "sm",
}: {
  icon: IconType;
  color: string;
  size?: "sm" | "md";
}) {
  const box = size === "sm" ? "h-[29px] w-[29px] rounded-[7px]" : "h-10 w-10 rounded-[10px]";
  return (
    <span className={`grid shrink-0 place-items-center text-white ${box}`} style={{ background: color }}>
      <Icon className={size === "sm" ? "h-[18px] w-[18px]" : "h-[22px] w-[22px]"} strokeWidth={2.2} />
    </span>
  );
}

/** A table row: optional icon, label on the left, value on the right. */
export function Row({
  icon,
  label,
  value,
  href,
  download,
  external,
  tint,
}: {
  icon?: ReactNode;
  label: ReactNode;
  value?: ReactNode;
  href?: string;
  download?: boolean;
  external?: boolean;
  tint?: boolean;
}) {
  const content = (
    <>
      {icon}
      <span className={`min-w-0 flex-1 ${tint ? "text-tint" : ""}`}>{label}</span>
      {value !== undefined && (
        <span className="min-w-0 truncate text-right text-secondary">{value}</span>
      )}
      {href && !tint && <ChevronRight className="h-4 w-4 shrink-0 text-tertiary" strokeWidth={2.5} />}
    </>
  );
  const cls = "flex min-h-11 items-center gap-3 px-4 py-2.5 text-[17px]";
  const style = icon ? ({ "--inset": "58px" } as React.CSSProperties) : undefined;
  if (!href)
    return (
      <div className={cls} style={style}>
        {content}
      </div>
    );
  return (
    <a
      href={href}
      download={download || undefined}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`${cls} transition-colors active:bg-cell-pressed hover:bg-cell-pressed/60 focus-visible:bg-cell-pressed focus-visible:outline-none`}
      style={style}
    >
      {content}
    </a>
  );
}

/** Free-form cell with standard padding. */
export function Cell({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`px-4 py-3 ${className}`}>{children}</div>;
}

export function Avatar({ size = 40 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="grid shrink-0 place-items-center rounded-full bg-gradient-to-b from-[#a5a5ab] to-[#86868b] font-semibold text-white"
      style={{ width: size, height: size, fontSize: size * 0.4 }}
    >
      {profile.initials}
    </span>
  );
}

