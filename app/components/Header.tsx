import Link from "next/link";
import { SITE_NAME, NAV } from "../lib/site";

export default function Header() {
  return (
    <header className="site-header sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-6">
        <Link href="/" className="flex items-baseline gap-2">
          <span className="display text-xl tracking-wide">{SITE_NAME}</span>
          <span className="hidden sm:inline text-[11px] text-muted">ハイロックス情報ポータル</span>
        </Link>
        <nav className="hidden lg:flex items-center gap-5 text-sm">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="nav-link">
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/about/" className="only-mobile text-sm font-bold text-blue">
          このサイトについて
        </Link>
      </div>
    </header>
  );
}
