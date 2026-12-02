import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../components/Breadcrumbs";
import { JsonLd } from "../../components/JsonLd";
import { GYMS, PREFS, AREA_MIN, EVIDENCE_NOTE, tierLabel } from "../../lib/gyms";
import { SITE_URL } from "../../lib/site";

export function generateStaticParams() {
  return GYMS.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const g = GYMS.find((x) => x.slug === slug);
  if (!g) return {};
  return {
    title: `${g.name}のHYROX（${g.pref}${g.city}）｜公式サイトで確認した設備・料金`,
    description: `${g.pref}${g.city}のHYROX施設。区分・体験の有無・料金・設備を公式サイトで確認してまとめました（${g.checked}確認）。${g.name}`.slice(0, 155),
    alternates: { canonical: `/gyms/${g.slug}/` },
  };
}

const NA = "記載なし";

// 収集データは複数の記載を「；」でつないでいる。1件ずつ分けて出す（文字はそのまま）。
const row = (label: string, value: string) => {
  const v = value || NA;
  const parts = v.split("；").map((x) => x.trim()).filter(Boolean);
  const muted = v.startsWith(NA) ? "text-muted" : "";
  return (
    <tr key={label}>
      <th>{label}</th>
      <td className={muted}>
        {parts.length > 1 ? (
          <ul className="space-y-1">
            {parts.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        ) : (
          v
        )}
      </td>
    </tr>
  );
};

export default async function GymPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const g = GYMS.find((x) => x.slug === slug);
  if (!g) notFound();
  const samePref = GYMS.filter((x) => x.pref === g.pref && x.slug !== g.slug);
  // 同じ都道府県の掲載が少ないページは、一覧からの1本だけで孤立しないよう
  // 並び順で前後にあたる施設も載せる（相互にリンクが張られる形にするため）
  const i = GYMS.findIndex((x) => x.slug === g.slug);
  const n = GYMS.length;
  const neighbors = [GYMS[(i - 2 + n) % n], GYMS[(i - 1 + n) % n], GYMS[(i + 1) % n], GYMS[(i + 2) % n]];
  // 並び順の前後は全ページで必ず載せる＝どのページにも相互リンクが張られる
  const near = [...samePref.slice(0, 4), ...neighbors].filter(
    (x, idx, arr) => x.slug !== g.slug && arr.findIndex((y) => y.slug === x.slug) === idx
  ).slice(0, 6);
  const pref = PREFS.find((p) => p.ja === g.pref);
  const hasArea = !!pref && pref.count >= AREA_MIN;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",
    name: g.name,
    url: `${SITE_URL}/gyms/${g.slug}/`,
    address: { "@type": "PostalAddress", addressRegion: g.pref, addressLocality: g.city, streetAddress: g.address },
    ...(g.officialUrl ? { sameAs: [g.officialUrl] } : {}),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <JsonLd data={jsonLd} />
      <Breadcrumbs
        items={[
          { label: "ジムを探す", href: "/gyms/" },
          ...(hasArea ? [{ label: g.pref, href: `/gyms/area/${pref!.slug}/` }] : []),
          { label: g.name },
        ]}
      />
      <p className="eyebrow mt-4">{g.pref}{g.city}</p>
      <h1 className="mt-2 text-3xl rule-blue">{g.name}</h1>
      <p className="mt-4"><span className="tag">{tierLabel(g.tier)}</span></p>

      <h2 className="mt-10 text-xl rule-blue">公式サイトの記載</h2>
      <blockquote className="notice mt-4 p-5 text-[15px] leading-relaxed">
        「{g.quote}」
      </blockquote>
      <p className="mt-3 text-sm text-ink-soft">
        {EVIDENCE_NOTE[g.evidence] ?? g.evidence}。出典：
        <a href={g.quoteUrl} target="_blank" rel="noopener noreferrer" className="underline text-blue break-all">
          {g.quoteUrl}
        </a>
        （{g.checked}確認）
      </p>

      <h2 className="mt-10 text-xl rule-blue">基本情報</h2>
      <div className="mt-4 overflow-x-auto">
        <table className="table-spec">
          <tbody>
            {row("施設名", g.name)}
            {row("運営会社", g.company)}
            {row("所在地", g.address)}
            {row("最寄り駅", g.station)}
            {row("HYROXの区分", tierLabel(g.tier))}
            {row("体験・ビジター", g.trial)}
            {row("料金の記載", g.price)}
            {row("HYROX関連の設備", g.facility)}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-sm text-ink-soft">
        公式サイト：
        <a href={g.officialUrl} target="_blank" rel="noopener noreferrer" className="underline text-blue break-all">
          {g.officialUrl}
        </a>
      </p>

      <div className="notice-signal mt-8 p-5">
        <p className="text-sm leading-relaxed">
          <strong>申し込みの前に公式サイトでご確認ください。</strong>
          上の内容は {g.checked} に公式サイトで確認したものです。料金・体験の条件・設備は変わります。
          当サイトは予約や問い合わせの窓口ではありません。「{NA}」とある項目は、公式サイトに書かれていなかったものです。
        </p>
      </div>

      {near.length > 0 && (
        <>
          <h2 className="mt-10 text-xl rule-blue">
            {samePref.length >= 3 ? `${g.pref}のほかの施設` : "ほかの施設"}
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {near.map((n) => (
              <li key={n.slug} className="card p-4">
                <Link href={`/gyms/${n.slug}/`} className="text-sm font-bold underline text-blue">
                  {n.name}
                </Link>
                <p className="mt-1 text-xs text-muted">{n.pref}{n.city}／{tierLabel(n.tier)}</p>
              </li>
            ))}
          </ul>
          {hasArea && (
            <p className="mt-4 text-sm">
              <Link href={`/gyms/area/${pref!.slug}/`} className="underline text-blue">
                {g.pref}の一覧（{pref!.count}施設）
              </Link>
            </p>
          )}
        </>
      )}
      <p className="mt-8 text-sm">
        <Link href="/gyms/" className="underline text-blue">全国のジム一覧にもどる</Link>
      </p>
    </main>
  );
}
