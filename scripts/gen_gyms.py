#!/usr/bin/env python3
"""data/gyms-*.csv から app/lib/gyms.ts を作る。
事実は tomomi-2 が各ジムの公式サイトで確認したもののみ（口コミ・評価は含まない）。
slug は公式URLのホスト名＋パスの末尾（公式サイト側のローマ字表記）から作る。"""
import csv, json, re, sys, unicodedata
from urllib.parse import urlparse
from collections import Counter

SRC = "data/gyms-2026-12-02.csv"
OUT = "app/lib/gyms.ts"

# 都道府県の英字表記は気象庁の多言語辞書（medical-db/dict/dictionary.json）から取る
PREF_EN = {}
try:
    rows = json.load(open("/Users/taro.hasegawa/.openclaw/workspace/medical-db/dict/dictionary.json"))
    for r in rows:
        if r.get("kind") == "prefecture" and r.get("lang") == "en":
            PREF_EN[r["value_ja"]] = r["text"]
except Exception:
    pass

def pref_slug(ja: str) -> str:
    en = PREF_EN.get(ja, ja)
    en = re.sub(r"\s*(Prefecture|Metropolis|Circuit)$", "", en)
    return en.lower().replace(" ", "-")

STOP = {"", "shop", "shops", "store", "stores", "location", "locations", "gym", "gyms",
        "index", "html", "php", "studio", "club", "tenpo", "access", "hyrox", "jp", "ja"}

def slugify(s: str) -> str:
    s = unicodedata.normalize("NFKC", s).lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s

def clean_seg(x: str) -> str:
    # index.html のような拡張子つきのパスは、拡張子を落としてから語ごとに不要語を外す
    # （落とさないと "index-html" が1語として残り、スラッグに出てしまう）
    x = re.sub(r"\.(html?|php|aspx?|cgi|do)$", "", x, flags=re.I)
    # 数字は落とさない（grandstone.jp/motomachi-2/ のように店舗を分ける番号のことがある）
    toks = [t for t in slugify(x).split("-") if t and t not in STOP]
    return "-".join(toks)

def make_slug(r):
    u = urlparse(r["公式URL"] or r["HYROX明記URL"])
    host = (u.netloc or "").replace("www.", "").split(".")[0]
    segs = [clean_seg(x) for x in u.path.split("/") if x]
    segs = [x for x in segs if x and x not in STOP and not re.fullmatch(r"\d+", x)]
    tail = segs[-1] if segs else ""
    base = slugify(host)
    if tail and tail != base:
        return f"{base}-{tail}"
    return base

def main():
    rows = [r for r in csv.DictReader(open(SRC, encoding="utf-8-sig")) if r["判定"] == "掲載可"]
    slugs = {}
    for r in rows:
        s = make_slug(r)
        slugs.setdefault(s, []).append(r)
    # 重複したものは id を足して分ける（違うジムが同じURLを根拠にしている場合）
    out = []
    for s, group in slugs.items():
        for i, r in enumerate(group):
            out.append((s if len(group) == 1 else f"{s}-{r['id']}", r))
    out.sort(key=lambda x: (x[1]["都道府県"], x[1]["市区町村"], x[1]["正式名称"]))

    def esc(v):
        return json.dumps((v or "").strip(), ensure_ascii=False)

    body = []
    for slug, r in out:
        body.append("  {\n" + "".join(
            f"    {k}: {v},\n" for k, v in [
                ("slug", esc(slug)), ("name", esc(r["正式名称"])), ("company", esc(r["運営会社"])),
                ("pref", esc(r["都道府県"])), ("prefSlug", esc(pref_slug(r["都道府県"]))),
                ("city", esc(r["市区町村"])), ("address", esc(r["住所"])), ("station", esc(r["最寄り駅"])),
                ("tier", esc(r["HYROX区分"])), ("quote", esc(r["HYROX明記の原文"])),
                ("quoteUrl", esc(r["HYROX明記URL"])), ("evidence", esc(r["根拠の種類"])),
                ("trial", esc(r["体験・ビジター"])), ("price", esc(r["料金の記載"])),
                ("facility", esc(r["設備"])), ("officialUrl", esc(r["公式URL"])),
                ("checked", esc(r["確認日"])),
            ]) + "  },")
    pc = Counter(r["都道府県"] for _, r in out)
    prefs = sorted(({"ja": p, "slug": pref_slug(p), "count": c} for p, c in pc.items()),
                   key=lambda x: -x["count"])
    ts = f'''// data/gyms-2026-12-02.csv から scripts/gen_gyms.py で生成。直接編集しない。
// 掲載しているのは各ジムの公式サイト（または運営会社自身の発表）で確認できた事実だけ。
// 口コミ・評価は扱わない。確認できなかった項目は「記載なし」。
export type Gym = {{
  slug: string; name: string; company: string; pref: string; prefSlug: string;
  city: string; address: string; station: string; tier: string; quote: string;
  quoteUrl: string; evidence: string; trial: string; price: string; facility: string;
  officialUrl: string; checked: string;
}};

export const GYMS: Gym[] = [
{chr(10).join(body)}
];

/** 掲載数が3件以上の都道府県だけ一覧ページを作る（地名だけ違うページを作らないため） */
export const AREA_MIN = 3;

export const PREFS: {{ ja: string; slug: string; count: number }}[] = {json.dumps(prefs, ensure_ascii=False)};

export const TIERS: {{ key: string; label: string; desc: string }}[] = [
  {{ key: "Training Club", label: "HYROX トレーニングクラブ", desc: "公式サイトや運営会社の発表で「HYROX トレーニングクラブ」として掲載されている施設です。" }},
  {{ key: "公認・認定", label: "公認・認定ジム", desc: "公式サイトで「HYROX公認」「認定ジム」と表記している施設です。" }},
  {{ key: "クラス・対策あり", label: "HYROX向けのクラスがある", desc: "クラブとしての掲載はありませんが、HYROX向けのクラスやプログラムがあると公式サイトに書かれている施設です。" }},
];

export const EVIDENCE_NOTE: Record<string, string> = {{
  "店舗・自社ページ": "その店舗のページに書かれています",
  "ブランドページ＋店舗ページ": "ブランドの公式ページと店舗ページの両方に書かれています",
  "ブランドページのみ": "ブランドの公式ページに書かれています（店舗ページには個別の記載なし）",
  "運営会社PR＋店舗ページ": "運営会社の発表と店舗ページの両方に書かれています",
  "運営会社PRのみ": "運営会社の発表に書かれています（店舗ページには個別の記載なし）",
  "公式LP": "公式サイトからリンクされた専用ページに書かれています",
}};
'''
    open(OUT, "w").write(ts)
    dup = [s for s, g in slugs.items() if len(g) > 1]
    print(f"{len(out)}件 / 都道府県{len(prefs)} / slug重複を分けたもの {len(dup)}: {dup[:5]}")
    print("一覧ページを作る県:", [p["ja"] for p in prefs if p["count"] >= 3])

main()
