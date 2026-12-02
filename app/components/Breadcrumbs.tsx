import Link from "next/link";
import { BreadcrumbJsonLd } from "./JsonLd";

/** 表示用パンくず。最後の要素は現在ページ(hrefなし)。JSON-LDも同じ並びで出力する。 */
export default function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <>
      <BreadcrumbJsonLd items={items} />
      <nav className="crumbs" aria-label="パンくず">
        <Link href="/">ホーム</Link>
        {items.map((it) => (
          <span key={it.label}>
            <span className="mx-2">›</span>
            {it.href ? <Link href={it.href}>{it.label}</Link> : <span>{it.label}</span>}
          </span>
        ))}
      </nav>
    </>
  );
}
