# LSPD Design Hub

FiveMと連携する警察管理ページのデザイン案、全15案です。

## 開き方
`index.html` をブラウザで開いてください。
- 既存5案（タイトルから再現した枠）+ 新規10案を一覧・検索・絞り込みできます
- 各案は「この案を開いて触る」から単体ページとして開けます
- 各案の中では 概要 / 隊員管理 / 昇進審査 / 指令・通報 の4画面を切り替えられます
- 隊員検索、状態変更、昇進の承認／保留、通報の割当が試せます（すべてダミーデータ）
- ★お気に入りと比較（最大3案）はHub側で使えます

## 既存5案について
既存5案は元のHTMLファイルをそのまま収録しています（Hubへ戻るボタンだけ追加）。
#1〜#4 はTailwind / Google Fonts / Font Awesome のCDNを使うため、
プレビューと表示にはインターネット接続が必要です。
Hub（index.html）の見た目は、同梱の `style.css` のデザイン
（濃灰パネル×青アクセント #49ACED、角丸12px）に合わせています。

## ファイル構成
- `index.html` … Design Hub 本体
- `style.css` … 受け取った元のスタイル（そのまま同梱）
- `hub.css` … Hub用スタイル（style.cssのデザイン言語に準拠）
- `designs/existing-01〜05-*.html` … 既存5案（元ファイルそのまま）
- `designs/new-01〜10-*.html` … 新規10案（各ファイル単体で動作）

## FiveM連携への進め方（次のステップ）
気に入った案が決まったら、そのHTMLをNUIとして組み込みます。
1. 選んだ案のHTML/CSS/JSをリソースの `html/` 配下へ置く
2. ダミーデータ部分を、Lua側から `SendNUIMessage` で渡す実データへ差し替える
3. ボタン操作（状態変更・承認・割当）を `RegisterNUICallback` へ接続する
   例: `fetch(`https://${GetParentResourceName()}/promote`, {method:'POST', body: JSON.stringify({id})})`
4. 隊員・階級・通報のデータ元（フレームワーク / DB）を決める
