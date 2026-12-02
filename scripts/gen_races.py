#!/usr/bin/env python3
"""data/races-2026-12-02.csv から app/lib/races.ts を作る。

出典は「どこが言っているか」で3つに分ける。
  主催の発表 … PR TIMES（HYROX Japan の運営会社のリリース）
  会場運営者 … インテックス大阪・ポートメッセなごや
  ジム・メディア … 認定ジムや媒体の記事（第三者）
この区別を画面に出すために、ここで出典のホストから種別を決める。
"""
import csv, json, re
from pathlib import Path
from urllib.parse import urlparse

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "data" / "races-2026-12-02.csv"
OUT = ROOT / "app" / "lib" / "races.ts"

# 出典の種別（ホスト→ラベル）。ここに無いホストは「その他」にして目立たせる。
KIND = {
    "prtimes.jp": "主催の発表",
    "www.intex-osaka.com": "会場運営者",
    "intex-osaka.com": "会場運営者",
    "portmesse.com": "会場運営者",
    "wellknotosaka.jp": "ジム・メディア",
    "element-gym.com": "ジム・メディア",
    "coolfitness.jp": "ジム・メディア",
    "metropolisjapan.com": "ジム・メディア",
}
# 種別ごとの並び順（強い出典を先に出す）
ORDER = {"主催の発表": 0, "会場運営者": 1, "ジム・メディア": 2, "その他": 3}


def kind_of(url: str) -> str:
    host = urlparse(url).netloc.lower()
    return KIND.get(host, "その他")


def parse_note(note: str):
    """備考から「URL「原文」」を全部取り出し、残りを注記として返す。

    引用の中に「」が入れ子で出てくる（例：「…1名で臨む「シングル」と…」）ので、
    先に ｜ で切ってから1断片ずつ読む。README に「区切りの ｜ は引用の外にある」
    と書かれているので、この切り方なら入れ子があっても壊れない。
    """
    sources, rest = [], []
    for part in note.split("｜"):
        part = part.strip()
        if not part:
            continue
        m = re.match(r"^(https?://\S+?)\s*「(.*)」\s*$", part, re.S)
        if m:
            sources.append({"url": m.group(1), "text": m.group(2), "kind": kind_of(m.group(1))})
        else:
            rest.append(part)
    sources.sort(key=lambda s: ORDER[s["kind"]])
    # 「会場・住所の出典：」のような前置きは、URLを別に出すので画面では不要
    text = " ".join(rest)
    text = re.sub(r"[^。]*?出典[:：]\s*", "", text)
    return sources, re.sub(r"\s+", " ", text).strip(" 。、")


def esc(v: str) -> str:
    return json.dumps((v or "").strip(), ensure_ascii=False)


def main():
    rows = list(csv.DictReader(open(SRC, encoding="utf-8-sig")))
    out = []
    for r in rows:
        sources, note = parse_note(r["備考"])
        out.append({
            "id": r["id"], "name": r["大会名"], "date": r["開催日"],
            "venue": r["会場名"], "address": r["会場住所"], "pref": r["都道府県"],
            "divisions": r["開催区分"], "entryStart": r["エントリー開始"],
            "entryEnd": r["エントリー締切"], "fee": r["参加費"],
            "officialUrl": r["公式URL"], "applyUrl": r["申込URL"],
            "sourceUrl": r["出典URL"], "quote": r["引用"], "checked": r["確認日"],
            "status": r["判定"], "note": note, "sources": sources,
        })

    lines = [
        "// data/races-2026-12-02.csv から scripts/gen_races.py で生成。直接編集しない。",
        "// 事実はすべて出典つき。公式サイト（hyrox.com / hyroxjapan.com）は robots.txt の指定により取得していない。",
        "export type RaceSource = { url: string; text: string; kind: string };",
        "export type Race = {",
        "  id: string; name: string; date: string; venue: string; address: string;",
        "  pref: string; divisions: string; entryStart: string; entryEnd: string;",
        "  fee: string; officialUrl: string; applyUrl: string; sourceUrl: string;",
        "  quote: string; checked: string; status: string; note: string; sources: RaceSource[];",
        "};",
        "",
        "export const RACES: Race[] = [",
    ]
    for d in out:
        lines.append("  {")
        for k in ("id", "name", "date", "venue", "address", "pref", "divisions",
                  "entryStart", "entryEnd", "fee", "officialUrl", "applyUrl",
                  "sourceUrl", "quote", "checked", "status", "note"):
            lines.append(f"    {k}: {esc(d[k])},")
        lines.append("    sources: [")
        for s in d["sources"]:
            lines.append(
                f'      {{ url: {esc(s["url"])}, text: {esc(s["text"])}, kind: {esc(s["kind"])} }},')
        lines.append("    ],")
        lines.append("  },")
    lines.append("];")
    lines.append("")
    lines.append("// 出典の種別の説明（画面に出す）")
    lines.append("export const SOURCE_KIND_NOTE: Record<string, string> = {")
    lines.append('  "主催の発表": "HYROXの大会を運営する会社が出した発表です。",')
    lines.append('  "会場運営者": "会場を運営している会社のページです。",')
    lines.append('  "ジム・メディア": "HYROXの認定ジムや媒体の記事です。主催の発表ではありません。",')
    lines.append('  "その他": "上のどれにも当てはまらない出どころです。",')
    lines.append("};")
    OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")

    n_ok = sum(1 for d in out if d["status"] == "掲載可")
    kinds = {}
    for d in out:
        for s in d["sources"]:
            kinds[s["kind"]] = kinds.get(s["kind"], 0) + 1
    print(f"{len(out)}大会 / 掲載可{n_ok} 保留{len(out)-n_ok} / 出典 {kinds}")
    if "その他" in kinds:
        print("⚠ 種別の分からない出典があります。KIND に足してください")


if __name__ == "__main__":
    main()
