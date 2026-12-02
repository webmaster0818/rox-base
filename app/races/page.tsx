import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { JsonLd } from "../components/JsonLd";
import { RACES, SOURCE_KIND_NOTE } from "../lib/races";
import { SITE_URL } from "../lib/site";

export const metadata: Metadata = {
  title: "HYROX（ハイロックス）日本の大会日程｜会場・区分を出典つきでまとめました",
  description:
    "日本で開催されるHYROXの大会を、開催日・会場・参加区分とあわせてまとめています。1件ずつ出典のリンクと確認日を付け、出どころが主催の発表か、ジム・メディアの記事かも分けて書いています。",
  alternates: { canonical: "/races/" },
};

const NA = ["記載なし", "未発表"];
const isNA = (v: string) => NA.some((n) => v.startsWith(n));

const row = (label: string, value: string) => (
  <tr key={label}>
    <th>{label}</th>
    <td className={isNA(value) ? "text-muted" : ""}>{value}</td>
  </tr>
);

export default function RacesPage() {
  const listed = RACES.filter((r) => r.status === "掲載可");
  const pending = RACES.filter((r) => r.status !== "掲載可");
  const checked = RACES[0]?.checked ?? "";
  const srcCount = RACES.reduce((n, r) => n + r.sources.length, 0);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "HYROX 日本の大会日程",
    url: `${SITE_URL}/races/`,
    numberOfItems: RACES.length,
    itemListElement: RACES.map((r, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: r.name,
    })),
  };

  const card = (r: (typeof RACES)[number]) => (
    <section key={r.id} className="card p-5 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className="tag">{r.pref}</span>
        {r.status !== "掲載可" && <span className="tag tag--muted">発表待ちの項目あり</span>}
      </div>
      <h3 className="mt-3 text-xl">{r.name}</h3>
      <p className="mt-2 text-[15px] leading-relaxed">{r.date}</p>

      <div className="mt-4 overflow-x-auto">
        <table className="table-spec">
          <tbody>
            {row("会場", r.venue)}
            {row("所在地", r.address)}
            {row("参加区分", r.divisions)}
            {row("エントリー開始", r.entryStart)}
            {row("エントリー締切", r.entryEnd)}
            {row("参加費", r.fee)}
          </tbody>
        </table>
      </div>

      <h4 className="mt-5 text-sm">この日程の出典</h4>
      <blockquote className="notice mt-2 p-4 text-sm leading-relaxed">「{r.quote}」</blockquote>
      <p className="mt-2 text-xs text-ink-soft">
        <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline text-blue break-all">
          {r.sourceUrl}
        </a>
        （{r.checked}確認）
      </p>

      {r.sources.length > 0 && (
        <details className="mt-4">
          <summary className="cursor-pointer text-sm text-blue">
            そのほかの項目の出典（{r.sources.length}件）
          </summary>
          <ul className="mt-3 space-y-3">
            {r.sources.map((s, i) => (
              <li key={i} className="border-l-2 border-line pl-3">
                <p className="text-xs text-muted">{s.kind}</p>
                <p className="mt-1 text-sm leading-relaxed">「{s.text}」</p>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-block text-xs underline text-blue break-all"
                >
                  {s.url}
                </a>
              </li>
            ))}
          </ul>
        </details>
      )}

      {r.note && (
        <p className="mt-4 text-xs leading-relaxed text-ink-soft">
          <span className="font-bold">補足：</span>
          {r.note}
        </p>
      )}
    </section>
  );

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd data={jsonLd} />
      <Breadcrumbs items={[{ label: "大会日程" }]} />

      <p className="eyebrow mt-4">RACE SCHEDULE</p>
      <h1 className="mt-2 text-3xl rule-blue">HYROXの日本の大会日程</h1>
      <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
        日本で開催されるHYROXの大会を{RACES.length}件まとめています（{checked}確認）。
        開催日・会場・参加区分は、出どころのページから引用し、{srcCount}件すべてにリンクを付けました。
        <strong>出どころが主催の発表か、ジムや媒体の記事かも分けて書いています。</strong>
      </p>

      <div className="notice mt-6 p-5">
        <h2 className="text-base">この一覧の読み方</h2>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed">
          {Object.entries(SOURCE_KIND_NOTE)
            .filter(([k]) => k !== "その他")
            .map(([k, v]) => (
              <li key={k}>
                <span className="font-bold">{k}</span>：{v}
              </li>
            ))}
          <li>
            公式に書かれていない項目は、空欄にせず<strong>「記載なし」</strong>と表示しています。
          </li>
          <li>
            ★<strong>当サイトはHYROXの公式サイト（hyrox.com・hyroxjapan.com）を読み取っていません。</strong>
            公式サイトが robots.txt で当サイトのような自動取得を断っているためです。
            申込の受付状況・締切・料金は、かならず公式サイトでご確認ください。
          </li>
        </ul>
      </div>

      <h2 className="mt-10 text-2xl rule-blue">開催が決まっている大会（{listed.length}件）</h2>
      <div className="mt-6 space-y-6">{listed.map(card)}</div>

      {pending.length > 0 && (
        <>
          <h2 className="mt-12 text-2xl rule-blue">まだ確かめられていない大会（{pending.length}件）</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-soft">
            開催の発表はあるものの、出どころによって日程が食い違っていたり、日程そのものが発表されていない大会です。
            分かっていることだけを、食い違いも含めてそのまま載せています。
          </p>
          <div className="mt-6 space-y-6">{pending.map(card)}</div>
        </>
      )}

      <div className="notice-signal mt-10 p-5">
        <p className="text-sm leading-relaxed">
          <strong>申し込みの前に公式サイトでご確認ください。</strong>
          上の内容は {checked} に、それぞれの出どころで確認したものです。日程・会場・料金は変わります。
          当サイトはHYROXおよびその運営会社とは関係がなく、申込や問い合わせの窓口ではありません。
        </p>
      </div>

      <p className="mt-8 text-sm">
        <Link href="/gyms/" className="underline text-blue">
          大会に向けて練習できるジムを探す
        </Link>
      </p>
    </main>
  );
}
