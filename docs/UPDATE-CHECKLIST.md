# 正式発表後の差し替えリスト

このサイトは「発表前に外に出していい内容」だけで組んでいます。
下記は、発表のタイミングに合わせて差し替える／追加する項目です。

正式表記：
- 日本語：**遠藤新太**（えんどう あらた）
- 英語：**Arata Endo**

---

## 1. 写真の差し替え

| 置き場 | 現在（仮） | 差し替え後 | 用途 |
|---|---|---|---|
| `img/hero-pc.jpg` | 雨粒のついたヘルメット写真（PC・1600×1066 程度） | 本人の顔と F4 マシンが分かる横向き写真 | トップ最上部（PC） |
| `img/hero-mobile.jpg` | 同上（縦トリミング用） | スマホで縦画面に耐える縦向き or 中央寄せの顔写真 | トップ最上部（スマホ） |
| `img/profile-pc.jpg` | パドック・スマイル写真 | （差し替え任意）F4 時代の静止写真があれば置き換え | プロフィール左カラム（PC） |
| `img/profile-mobile.jpg` | 同上 | スマホ用トリミング | プロフィール（スマホ） |

**メモ**
- ヒーロー画像は `<picture>` で PC / スマホを分けています。差し替えは `img/hero-pc.jpg` と `img/hero-mobile.jpg` を置き換えるだけ。
- トリミング微調整は CSS の `.hero picture img { object-position }` と、`@media (max-width: 768px)` 下のオーバーライドで。
- 既存の karting 時代の写真（`bahrain-2021.jpg` ほか）はそのまま温存しています。将来ニュース・ギャラリーで使えます。

---

## 2. 文章の差し替え

### トップ（ヒーロー直下）のメタ行
`index.html` の `.hero-meta` 内：
```html
<span data-ja="2026シーズン・欧州カート参戦中"
      data-en="2026 Season · European Karting">2026シーズン・欧州カート参戦中</span>
```
→ F4 デビュー発表後：
```html
<span data-ja="2027シーズン・【チーム名】で【シリーズ名】参戦"
      data-en="2027 Season · 【Team Name】, 【Series Name】">...</span>
```
※ 承認されたチーム名・シリーズ名のみ使う。

### プロフィール 2026 ハイライト
`.highlights` 内の 2026 セルを、公開範囲に合わせて更新。

### 年別戦績 2026 行
`<div class="race-row highlight">` の 2026 の行を、シーズン結果を踏まえて書き直し。

### 2027 F4 の正式発表
`.timeline` の最上部に新しい `<div class="race-row highlight">` を追加：
```html
<div class="race-row highlight">
  <div class="race-year">2027<span class="age">15歳</span></div>
  <div class="race-tag eu">EU</div>
  <div class="race-event">
    <span class="only-ja"><strong>【チーム名】 F4 参戦</strong><br>【シリーズ名】</span>
    <span class="only-en"><strong>【Team Name】 — F4</strong><br>【Series Name】</span>
  </div>
  <div class="race-result">CURRENT</div>
</div>
```

---

## 3. ニュース記事の追加

現状は **セクションごと非表示**（`<section id="news" hidden>`）。
最初の記事が決まったら以下を実施：

1. `index.html` の `<section id="news" class="news" hidden>` の `hidden` を外す
2. `.news-empty` ブロックを記事カードに置き換え
3. ナビの `<li hidden><a href="#news" …>` と、フッターの `<a href="#news" … hidden>` の `hidden` を外す

記事フォーマット：日付・大会名・結果・写真1〜3枚・本人コメント・公式結果リンク。
最初の投稿は参戦発表、以降はレース報告。

**LN4 プレスキット**（https://www.ln4fusion.com/press）の写真は、各使用ごとに用途・クレジットを個別確認してから掲載。常設トップや協賛ページ、背景には入れない。

---

## 4. パートナー掲載

現状は **セクションごと非表示**（`<section id="partners" hidden>`）。
承認済みパートナーが揃ったら以下を実施：

1. `<section class="partners" id="partners" hidden>` の `hidden` を外す
2. `.partners-empty` を、承認済みロゴ・社名・リンクのグリッドに置き換え
3. ナビ・フッターの `#partners` リンクの `hidden` を外す

掲載範囲（ロゴ・社名・リンク有無）はパートナー側と要確認。

---

## 5. SNS / 外部リンク

今回、Instagram 等の公式アカウントリンクは未掲載。
運用アカウントが決まったら、フッターと `#contact` に追加。

---

## 6. 問い合わせ先の確認

`#contact` の AAA motor sports 窓口：
- Email: `info@arataendo.com`（改修前と同じ）

実際にこのアドレスで受信するか、転送先、別アドレスに差し替えるかは
確定次第ご指示ください（必要なら協賛と取材を別アドレスに分けることも可能）。
TEL や住所は現在の表示には含めていません。追加する場合は原稿をいただければ反映します。

---

## 7. パスワードゲート

今の `index.html` にパスワードゲート（SHA-256 ハッシュ）が入っています。
正式公開のタイミングで、`<script>` と `<style id="gate-style">` のブロックを削除。

---

## 8. SEO / メタ

`<meta name="robots" content="noindex,nofollow">` を正式公開時に外す。
`<title>` と `<meta name="description">` を公開用に整える（現状：「遠藤新太 — Arata Endo | Racing Driver」）。
OG / Twitter メタは `profile` タイプで「遠藤新太 — Arata Endo」を設定済。
正式発表後、OG 画像（`og:image` / `twitter:image`、推奨 1200×630）を追加（例：`img/og.jpg`）。

---

## 9. ドメインと配信

現状の `CNAME` は `arataendo.com`。
`endoarata.com` でも運用する場合は、別途ドメイン設定と CNAME 戦略を確認。
