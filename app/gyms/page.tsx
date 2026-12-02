import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { GYMS, PREFS, TIERS, AREA_MIN, EVIDENCE_NOTE, tierLabel } from "../lib/gyms";
import { SITE_NAME } from "../lib/site";

export const metadata: Metadata = {
  title: `HYROXのトレーニングができるジム一覧（全国${GYMS.length}施設）`,
  description: `HYROX（ハイロックス）のトレーニングクラブ・公認ジム・対策クラスがある施設を全国${GYMS.length>>0}件掲載。所在地・体験の有無・料金・設備を各ジムの公式サイトで確認し、出典と確認日つきでまとめています。`,
  alternates: { canonical: "/gyms/" },
};

export default function GymsHub() {
  const areaPrefs = PREFS.filter((p) => p.count >= AREA_MIN);
  const otherPrefs = PREFS.filter((p) => p.count < AREA_MIN);
  const byTier = (k: string) => GYMS.filter((g) => g.tier === k);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <Breadcrumbs items={[{ label: "ジムを探す" }]} />
      <p className="eyebrow mt-4">GYM DIRECTORY</p>
      <h1 className="mt-2 text-3xl sm:text-4xl rule-blue">
        HYROXのトレーニングができるジム一覧（全国{GYMS.length}施設）
      </h1>
      <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
        HYROXのトレーニングクラブ、公認・認定ジム、HYROX向けのクラスがある施設をまとめています。
        掲載している内容は、<strong>各ジムの公式サイト（または運営会社自身の発表）で確認できた事実だけ</strong>です。
        確認した日と、その記載が載っているページへのリンクを1件ずつ付けています。
      </p>

      <div className="notice mt-6 p-5">
        <h2 className="text-base">この一覧の作り方</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          <li>・事実の出どころは<strong>そのジムの公式サイト</strong>です。第三者のまとめサイトは候補を探すためだけに使っています</li>
          <li>・<strong>口コミ・星の評価は載せていません</strong>（当サイトは利用者の投稿を受け付けていないため）</li>
          <li>・公式サイトに書かれていない項目は、空欄にせず<strong>「記載なし」</strong>と表示しています</li>
          <li>・料金や体験の条件は変わります。申し込みの前にかならず公式サイトでご確認ください</li>
        </ul>
        <p className="mt-3 text-sm">
          <Link href="/verification-policy/" className="underline text-blue">情報の確認方法</Link>
        </p>
      </div>

      <h2 className="mt-12 text-2xl rule-blue">掲載の区分</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {TIERS.map((t) => (
          <div key={t.key} className="card p-5">
            <p className="display text-3xl">{byTier(t.key).length}<span className="text-base ml-1">施設</span></p>
            <h3 className="mt-1 text-base">{t.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{t.desc}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl rule-blue">エリアから探す</h2>
      <p className="mt-4 text-sm text-ink-soft">
        掲載が{AREA_MIN}件以上ある都道府県は一覧ページを用意しています。それ以外の県は下の全施設の表からご確認ください。
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        {areaPrefs.map((p) => (
          <Link key={p.slug} href={`/gyms/area/${p.slug}/`} className="tag">
            {p.ja}（{p.count}）
          </Link>
        ))}
        {otherPrefs.map((p) => (
          <span key={p.slug} className="tag tag--muted">
            {p.ja}（{p.count}）
          </span>
        ))}
      </div>

      <h2 className="mt-12 text-2xl rule-blue">全{GYMS.length}施設</h2>
      <div className="mt-6 overflow-x-auto">
        <table className="table-spec">
          <thead>
            <tr>
              <th>施設名</th>
              <th>所在地</th>
              <th>区分</th>
              <th>公式の記載がある場所</th>
              <th>確認日</th>
            </tr>
          </thead>
          <tbody>
            {GYMS.map((g) => (
              <tr key={g.slug}>
                <td>
                  <Link href={`/gyms/${g.slug}/`} className="underline text-blue font-bold">
                    {g.name}
                  </Link>
                </td>
                <td className="whitespace-nowrap">{g.pref}{g.city}</td>
                <td className="whitespace-nowrap">{tierLabel(g.tier)}</td>
                <td>{EVIDENCE_NOTE[g.evidence] ?? g.evidence}</td>
                <td className="whitespace-nowrap">{g.checked}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-5 text-xs text-muted">
        {SITE_NAME} はHYROXおよびその運営会社とは関係のない情報サイトです。掲載しているジムとの提携関係はありません。
      </p>
    </main>
  );
}
