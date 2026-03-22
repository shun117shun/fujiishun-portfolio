import { BookMarked, Github, Linkedin, type LucideIcon } from "lucide-react";

import type { SocialLink } from "@/lib/data/profile";

const iconById: Record<string, LucideIcon> = {
  github: Github,
  zenn: BookMarked,
  qiita: BookMarked,
  linkedin: Linkedin,
};

function SocialIcon({ id }: { id: string }) {
  const Icon = iconById[id] ?? BookMarked;
  return <Icon className="size-4 shrink-0" aria-hidden />;
}

interface SocialLinksProps {
  links: SocialLink[];
  className?: string;
  linkClassName?: string;
}

export function SocialLinks({ links, className = "", linkClassName = "" }: SocialLinksProps) {
  if (links.length === 0) return null;

  return (
    <ul
      className={`flex flex-wrap items-center gap-3 ${className}`.trim()}
      role="list"
    >
      {links.map((link) => (
        <li key={link.id}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className={
              `inline-flex items-center gap-2 rounded-lg border border-border/70 bg-background/60 px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted/65 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${linkClassName}`.trim()
            }
            aria-label={
              link.hint ? `${link.label}（${link.hint}）` : `${link.label}（新しいタブで開く）`
            }
          >
            <SocialIcon id={link.id} />
            <span>{link.label}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
