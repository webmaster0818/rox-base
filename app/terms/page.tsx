import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "../components/Breadcrumbs";
import { SITE_NAME, OPERATOR } from "../lib/site";

export const metadata: Metadata = {
  title: "利用規約",
  description: `${SITE_NAME}の利用規約です。掲載内容の取り扱い、著作権、禁止事項、免責事項を定めています。`,
  alternates: { canonical: "/terms/" },
};

export default function Terms() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <Breadcrumbs items={[{ label: "利用規約" }]} />
      <h1 className="mt-4 text-3xl rule-blue">利用規約</h1>
      <p className="mt-5 text-sm leading-relaxed text-ink-soft">
        本規約は、{OPERATOR}（以下「当社」）が運営する {SITE_NAME}（以下「当サイト」）の利用条件を定めるものです。
        当サイトをご利用いただいた時点で、本規約に同意いただいたものとみなします。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第1条（当サイトの位置づけ）</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトは、HYROXおよびその運営会社とは関係のない、独自に運営する情報サイトです。
        大会の主催・運営・エントリー受付は行っていません。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第2条（掲載内容の取り扱い）</h2>
      <ol className="mt-4 list-decimal pl-5 space-y-2 text-sm leading-relaxed text-ink-soft">
        <li>
          掲載内容は、公式サイトなどで確認した時点の情報です。その後に変更される場合があります。
        </li>
        <li>
          エントリー、入会、購入などの判断を行う際は、かならず各公式サイトで最新の内容をご確認ください。
        </li>
        <li>当社は、掲載内容の正確性・完全性・最新性について保証するものではありません。</li>
      </ol>

      <h2 className="mt-10 text-xl rule-blue">第3条（著作権）</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトに掲載している文章・図表の著作権は当社に帰属します。
        引用の範囲を超えて複製・転載する場合は、事前にご連絡ください。
        なお、第三者が権利を有する名称・商標は、各権利者に帰属します。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第4条（禁止事項）</h2>
      <ul className="mt-4 space-y-2 text-sm leading-relaxed text-ink-soft">
        <li>法令または公序良俗に反する行為</li>
        <li>当サイトの運営を妨げる行為、サーバーに過度の負荷をかける行為</li>
        <li>当サイトの情報を改変して、当サイトの見解であるかのように公開する行為</li>
      </ul>

      <h2 className="mt-10 text-xl rule-blue">第5条（広告について）</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトには、広告（アフィリエイトプログラム）を利用したリンクを掲載する場合があります。
        その場合は、広告であることがわかる表記を行います。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第6条（免責事項）</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当サイトの利用、または掲載内容を利用したことによって生じた損害について、当社は責任を負いかねます。
        外部サイトへのリンク先の内容についても同様です。
      </p>

      <h2 className="mt-10 text-xl rule-blue">第7条（規約の変更）</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-soft">
        当社は、必要と判断した場合、本規約を変更することがあります。変更後の内容は当サイトに掲載した時点で効力を生じます。
      </p>

      <p className="mt-8 text-sm text-muted">
        お問い合わせは
        <Link href="/contact/" className="underline text-blue mx-1">
          こちら
        </Link>
        をご覧ください。
      </p>
      <p className="mt-6 text-xs text-muted">制定日：2026年12月2日</p>
    </main>
  );
}
