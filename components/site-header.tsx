import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#links", label: "Links" },
  { href: "#career-narrative", label: "Story" },
  { href: "#projects", label: "プロジェクト" },
  { href: "#skills", label: "スキル" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-6 md:px-10">
        <a href="#" className="text-sm font-semibold tracking-wide text-foreground">
          Portfolio
        </a>

        <div className="flex items-center gap-2">
          <nav className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="link-fade rounded-md px-2 py-1 text-xs text-muted-foreground hover:bg-muted/65 hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
