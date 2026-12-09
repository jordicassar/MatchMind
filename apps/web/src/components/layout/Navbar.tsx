"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, List } from "lucide-react";
import { cn } from "@/lib/utils";
import LogoMark from "./LogoMark";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/standings", label: "Standings", icon: List},
  { href: "/accuracy", label: "Accuracy", icon: BarChart3 },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold text-xl tracking-tight text-foreground hover:text-primary transition-colors">
          <LogoMark className="h-7 w-7 text-foreground" />
          LigaLens
        </Link>

        <nav className="flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "rounded-md px-4 py-2 text-sm font-medium transition-colors",
                pathname === href
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
