import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { GYMS, PREFS, AREA_MIN, EVIDENCE_NOTE, tierLabel } from "../../../lib/gyms";

const areas = () => PREFS.filter((p) => p.count >= AREA_MIN);

export function generateStaticParams() {
  return areas().map((p) => ({ pref: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ pref: string }> }): Promise<Metadata> {
  const { pref } = await params;
  const p = areas().find((x) => x.slug === pref);
  if (!p) return {};
  return {
    title: `${p.ja}のHYROXジム${p.count}施設｜設備・体験・料金を公式サイトで確認`,
    description: `${p.ja}でHYROXのトレーニングができる${p.count}施設を、市区町村・区分・体験の有無つきで掲載。内容は各ジムの公式サイトで確認し、出典と確認日を付けています。`,
    alternates: { canonical: `/gyms/area/${p.slug}/` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ pref: string }> }) {
  const { pref } = await params;
  const p = areas().find((x) => x.slug === pref);
  if (!p) notFound();
  const list = GYMS.filter((g) => g.pref === p.ja);
  const cities = Array.from(new Set(list.map((g) => g.city)));

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Breadcrumbs items={[{ label: "ジムを探す", href: "/gyms/" }, { label: p.ja }]} />
      <p className="eyebrow mt-4">{p.ja}</p>
      <h1 className="mt-2 text-3xl rule-blue">{p.ja}のHYROXジム（{list.length}施設）</h1>
      <p className="mt-5 text-[15px] leading-relaxed text-ink-soft">
        {p.ja}でHYROXのトレーニングができる施設です（{cities.length}市区町村）。
        区分・体験の有無・公式の記載がある場所を並べています。内容は各ジムの公式サイトで確認したもので、
        施設名から各ページに入ると、料金や設備の記載と出典リンクを確認できます。
      </p>

      <div className="mt-6 overflow-x-auto">
        <table className="table-spec">
          <thead>
            <tr>
              <th>施設名</th>
              <th>市区町村</th>
              <th>区分</th>
              <th>体験・ビジター</th>
              <th>確認日</th>
            </tr>
          </thead>
          <tbody>
            {list.map((g) => (
              <tr key={g.slug}>
                <td>
                  <Link href={`/gyms/${g.slug}/`} className="underline text-blue font-bold">{g.name}</Link>
                  <span className="block text-xs text-muted mt-0.5">{EVIDENCE_NOTE[g.evidence] ?? g.evidence}</span>
                </td>
                <td className="whitespace-nowrap">{g.city}</td>
                <td className="whitespace-nowrap">{tierLabel(g.tier)}</td>
                <td>{g.trial || "記載なし"}</td>
                <td className="whitespace-nowrap">{g.checked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="notice-signal mt-8 p-5 text-sm leading-relaxed">
        料金・体験の条件は変わります。申し込みの前にかならず各ジムの公式サイトでご確認ください。当サイトは予約・問い合わせの窓口ではありません。
      </div>

      <h2 className="mt-10 text-xl rule-blue">ほかのエリア</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {areas().filter((x) => x.slug !== p.slug).map((x) => (
          <Link key={x.slug} href={`/gyms/area/${x.slug}/`} className="tag">{x.ja}（{x.count}）</Link>
        ))}
      </div>
      <p className="mt-6 text-sm">
        <Link href="/gyms/" className="underline text-blue">全国のジム一覧（{GYMS.length}施設）</Link>
      </p>
    </main>
  );
}
