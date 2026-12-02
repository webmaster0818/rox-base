# HYROX 日本大会データ（races.csv / youkakunin.csv）

確認日: 2026-12-02（全行）。文字コード UTF-8・改行 LF。

## 件数

| 年 | id | 判定 |
|---|---|---|
| 2026（開催済み） | 2026-osaka（AirAsia HYROX OSAKA） | 掲載可 |
| 2026（開催済み） | 2026-chiba（AirAsia HYROX Chiba） | 掲載可 |
| 2027（発表済み） | 2027-osaka（BYD HYROX Osaka） | 保留（最終日が出典間で不一致） |
| 2027（発表済み） | 2027-nagoya（JR Central HYROX Nagoya） | 掲載可 |
| 2027?（未確定） | 2027-fukuoka（正式名称は記載なし） | 保留（掲載有無・年とも未確定） |

合計 5 行。掲載可 3、保留 2、不可 0。youkakunin.csv は 14 項目。

対象外とした大会:
- HYROX YOKOHAMA（2025年8月9日・パシフィコ横浜、日本初開催）。2025年開催のため対象外（出典: https://prtimes.jp/main/html/rd/p/000000001.000157719.html と 000000007 / 000000009）。
- 東京・甲府: 大会は見つかりませんでした。ジム記事・メディア記事（element-gym.com 10/3時点、racedayjapan.com 9/16時点）は、公式一覧に東京の大会は載っていないと書いています。甲府の大会に触れた情報源はありませんでした。

## 列の説明

- id: `開催年-都市`。
- 大会名: 冠スポンサー付きの名称。表記揺れは（）内と備考に記載。
- 開催日: 出典の表記を和暦で統一（〜）。2027-osaka は2つの説を併記。
- 会場名 / 会場住所: 主催の発表、または会場運営者のページ。2027年の2大会は会場名・住所ともジム記事が出典です（会場運営者のカレンダーには12/2時点で未掲載）。
- 開催区分: 出典に明記されている区分のみ。表記は出典どおり（大阪2026は「シングルズプロ」、千葉2026は「シングルプロ」）。
- エントリー開始 / 締切 / 参加費: 許可ソースに大会固有の記載があるものだけを入れました。それ以外は「記載なし」、福岡のように大会自体が未確定のものは「未発表」。
- 公式URL / 申込URL: 許可ソースの本文またはリンクに書かれていたURLを転記しただけで、開いていません（hyrox.com / hyroxjapan.com は robots の都合で未訪問）。
- 出典URL / 引用: 主となる事実（主に開催日）の出典と原文。引用はすべてスクリプトで取得したページ本文との完全一致を確認済みです。
- 備考: そのほかの各事実の `URL「原文」` を ｜ で区切って列挙し、末尾に注記を付けています。区切りの ｜ は引用の外にあります（引用の中で別の文をつないでいる箇所はありません）。
- 判定: 掲載可 / 保留 / 不可。保留の理由は備考の先頭に書いています。

## 使った情報源（すべて 2026-12-02 に取得）

主催の発表（PR TIMES、Hybrid Fitness Racing HK Limited）
- https://prtimes.jp/main/html/rd/p/000000010.000157719.html（大阪2026 開催告知、2026/1/21）
- https://prtimes.jp/main/html/rd/p/000000011.000157719.html（大阪2026 開催報告、2026/2/13）
- https://prtimes.jp/main/html/rd/p/000000012.000157719.html（千葉2026 開催告知・2026/27シーズン日程、2026/7/21）
- https://prtimes.jp/main/html/rd/p/000000013.000157719.html（千葉2026 開催報告・2026/27シーズン日程、2026/8/13）。この会社の 000000014〜22 は404でした。

会場運営者
- https://www.intex-osaka.com/jp/event/ajax_search/?keyword=HYROX（インテックス大阪のイベント検索。大阪2026の使用館と観客料金。2027年分は未掲載）
- https://portmesse.com/access ・ https://portmesse.com/outline（ポートメッセなごやの所在地）。https://portmesse.com/events の2027年4月分にHYROXの掲載はありません。

ジム
- https://wellknotosaka.jp/blog/hyrox-2027-japan-schedule ・ https://wellknotosaka.jp/blog/hyrox-osaka-2027-entry-guide（WELL KNOT OSAKA、HYROX認定ジム）
- https://element-gym.com/column/hyrox-osaka/ ・ https://element-gym.com/column/hyrox-nagoya/ ・ https://element-gym.com/column/hyrox-race-guide-japan/（ELEMENT、HYROX公認ジム）

メディア
- https://coolfitness.jp/articles/hyrox-osaka-2027/ ・ https://coolfitness.jp/articles/hyrox-nagoya-2027/
- https://metropolisjapan.com/events/hyrox-chiba/
- 参照したが引用はしていないもの: https://dime.jp/genre/2074816/ （PR10の転載）、https://www.fitnesslove.net/fitnesscategory/hyrox/147516/

閲覧したが採用しなかったもの: runliftrace.com、racedayjapan.com、gymcloud.jp（個人・アフィリエイトのブログで、ジムでもメディアでもないため）。rundida.com と roxradar.com は検索結果で見ただけで、開いていません（自動収集のデータで、未照合と自ら注記しているため）。

## 不確かな点

1. 大阪2027の最終日: 主催のPR TIMES（7/21・8/13）は「1月21日（木）～1月24日（日）」。WELL KNOT（10/5確認）、ELEMENT、CoolFitness（11/30確認）は公式ページを根拠に「1月25日（月）まで」としています。CoolFitness によると、当初は4日間で案内され、後に25日まで延びたようです。公式で確定するまで保留にしています。
2. 名古屋2027の住所: 記事が示す「金城ふ頭3丁目2-1」は第1展示館の所在地で、施設全体の所在地は「金城ふ頭二丁目2番地」です。使用展示館は発表されていません。
3. 名古屋2027の大会名: PR TIMESでは「HYROX Nagoya」、12/1の記事では「JR Central HYROX Nagoya」。冠が付いたと見て、新しい方を主表記にしました。
4. 福岡: 公式一覧に日付未発表で載っているとするのはELEMENT記事（10/3時点）だけです。開催年も分からないため、id の「2027」は仮のものです。
5. 大阪2027の参加費は10/5時点の表示価格で、動的価格の可能性があります。runliftrace（11/13確認）も同じ金額でした（リレーは19,938円と丸め表記）。
6. 2026年の2大会の参加費・エントリー期間は、許可ソースでは見つかりませんでした。
7. 2027年の2大会は、ジム記事によるとアスリートチケットがほぼ完売です（大阪は11/30時点でアダプティブのシングル以外、名古屋は12/1時点）。販売状況は列にしていません。

## 検品（2026-12-02）

- 両CSVとも csv モジュールで読み込めることを確認。列数は races 17列、youkakunin 4列で全行そろっています。CR 文字なし、空セルなし、「…」なし。
- 引用41件（出典URL・引用列が5件、備考内が36件）は、ビルド時に取得したページ本文と完全一致することをスクリプトで確認しました。
- 公開ページを取り直して照合したのは3件で、すべて一致: wellknotosaka.jp の schedule 記事、portmesse.com/access、coolfitness.jp の osaka-2027 記事。
- element-gym.com は、照合のための再取得（Python urllib の既定UA）で 403 になったため、それ以降は取得していません（UA変更などの回避はしていません）。同サイトの引用は、最初に curl で取得した本文（200）で照合したものです。
