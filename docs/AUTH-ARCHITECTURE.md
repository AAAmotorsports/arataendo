# サポーター限定ページ — 認証アーキテクチャ

## 要件（ご指示）

- **共通パスワード方式**：個別アカウント・ワンタイムコードは使わない
- AAA motor sports が協賛企業・サポーターに同じパスワードを配布
- 一度入力したら、**同じ端末ではしばらく再入力なし** で読める
- **サーバー側でパスワード検証**（ブラウザのローカル保護だけでは不可）
- **記事 HTML・写真・PDF の直接URLも保護**（URLを知っているだけでは開けない）
- 公開サイトは **GitHub Pages のまま** 維持
- 限定ページは **別に配信** する

---

## 今の状態（プロトタイプ）

`supporters/` 配下に UI プロトタイプを配置しました。
**サーバー認証はまだ入っていません。** 現状は以下です：

| 要素 | 現状 | 本番で必要なこと |
|---|---|---|
| ログイン画面 | `supporters/index.html`（見た目完成） | そのまま UI 流用 |
| パスワード検証 | JS 内の文字列比較（`preview`） | **サーバー側で検証** |
| ログイン状態の保持 | `sessionStorage` / `localStorage` フラグ | **サーバー発行の署名付き Cookie** |
| 記事 HTML の保護 | 画面上で非表示にするだけ、直接URLで開ける | **Cookie を持たないリクエストに 401/302 を返す** |
| 写真・PDF の保護 | 公開 `img/` に置けば誰でも見られる | **認証済みリクエストのみに配信** |

このままでは「HTMLを隠すだけ」になります。本番で動かすには下記いずれかの構成追加が必要です。

---

## 推奨構成：Cloudflare Workers（別サブドメイン）

### 概要

```
arataendo.com                         → GitHub Pages（公開サイト・現状維持）
supporters.arataendo.com              → Cloudflare Worker（新規）
                                        ├─ Cookie なし   → ログイン画面を返す
                                        ├─ POST /login   → パスワード検証 → 署名付き Cookie 発行
                                        └─ Cookie あり   → R2 / 内部ストレージから記事・画像・PDF を配信
```

- **公開サイトは一切変更なし**。GitHub Pages のまま
- サポーター領域だけ別サブドメインで Cloudflare Worker が担当
- Worker に、HTML・写真・PDF をすべて置く（または R2 バケットから認証付きで配る）
- どの URL も Cookie チェックを通るので「直接リンク」でも守れる
- Cloudflare 無料プランで1日10万リクエストまで無料。想定規模（協賛数十社）なら余裕

### なぜ Cloudflare Workers か

- 既存サイト（GH Pages）に手を入れない
- DNS を Cloudflare に切り替えるだけで導入できる（`arataendo.com` の設定変更は最小）
- 無料枠内で足りる
- 一つの Worker で「ログイン画面・パスワード検証・Cookie 発行・静的配信」まで完結する
- 写真・PDF は Cloudflare R2（S3 互換、無料枠あり）に置けば、Worker からのみ配信可能

### パスワード検証の仕組み

1. AAA が決めたパスワードを **ハッシュ化**（Argon2id or bcrypt）し、Worker の環境変数（Secret）に保存
2. ログインフォームの POST を Worker が受け取り、送信されたパスワードを同じアルゴリズムで照合
3. 照合 OK → **署名付き Cookie（HMAC-SHA256）** を発行
4. Cookie 属性：
   - `HttpOnly`：JavaScript から読めない
   - `Secure`：HTTPS のみ
   - `SameSite=Lax`：CSRF 防止
   - `Max-Age=2592000`（30日）：「しばらく再入力なし」の実装
   - `Domain=supporters.arataendo.com` に限定
5. 以降のリクエストは Cookie の署名を Worker が検証。改ざん・偽造があれば 401

### 記事・写真・PDF の保護

- 記事 HTML（`report-*.html`）も Worker が配信。Cookie 検証を通らない場合は 302 でログインへ
- 写真・PDF は R2 バケットに置き、Worker 経由（`supporters.arataendo.com/assets/...`）で配信
- R2 への直接URLは外部に出さない
- `Cache-Control: private, no-store` にして CDN キャッシュで漏れないように

### パスワードの更新・無効化

- Worker の Secret を書き換えればパスワードが即日変わる（デプロイ30秒程度）
- 既発行 Cookie の一括無効化には、Cookie に埋める署名バージョン（`v=1`）を Secret 側にも持ち、`v` を上げると既発行が全て無効になる
- 協賛・サポーター側に新パスワードを案内

---

## 代替案：Netlify に限定ページだけ配置

もし Cloudflare を使いたくない場合：

- `supporters.arataendo.com` を Netlify に向け、Netlify Edge Functions で同じことを実装
- Netlify は無料枠内で動く
- 公開サイトは引き続き GH Pages

機能・コストはほぼ同等。Cloudflare 側に DNS が置ければ Workers が最短です。

---

## やってはいけない構成

ご指示の「公開HTMLを隠すだけの方式や共通パスワードにはせず」に該当するもの：

- ❌ sessionStorage でフラグを立てるだけ（＝ 現プロトタイプの動き。直接URLで開ける）
- ❌ `.htaccess` の Basic 認証を GH Pages に書く（GH Pages は `.htaccess` を解釈しない）
- ❌ Bundle 内にパスワードハッシュを書き、ブラウザで検証（ソースを読めば回避できる）
- ❌ 画像だけ別サービス（Cloudinary 等）に置いて URL を隠す（知られたら終わり）

---

## 切替手順（本番導入時）

1. Cloudflare アカウント作成、`arataendo.com` の DNS を Cloudflare に委譲
2. `supporters.arataendo.com` の CNAME を Workers ルートに向ける
3. Worker を1つ書く（下記ファイル構成）
4. 現プロトタイプの `supporters/*.html` を Worker のアセットとしてデプロイ
5. パスワードを Secret に設定：`wrangler secret put SHARED_PW_HASH`
6. Cookie 署名鍵を Secret に設定：`wrangler secret put COOKIE_SECRET`
7. ダミーパスワードでログインできること、Cookie が付与されること、未ログインでは 401 になることを確認
8. 本番パスワードに差し替え、AAA から協賛・サポーターへ配布

### Worker のファイル構成（例）

```
supporters-worker/
├── wrangler.toml
├── src/
│   ├── index.ts          # エントリー。パス分岐
│   ├── auth.ts           # Cookie 発行・検証
│   ├── login.ts          # POST /login のハンドラ
│   └── static.ts         # 静的ファイルの配信
├── public/               # 現プロトタイプの HTML / CSS / JS をそのまま配置
│   ├── index.html
│   ├── supporters.css
│   ├── supporters.js
│   └── report-sample-01.html
└── assets/               # 本番の写真・PDF（R2 に置く場合はここは空）
```

### 実装の分量

Worker の中身は **100〜200行** 程度で収まります。
認証付き配信で必要なのは「Cookie 発行／検証ユーティリティ」と「パス別のハンドラ」だけ。

---

## プロトタイプの動かし方（今回のレビュー用）

- URL：`/supporters/`（ログイン画面）
- プロトタイプ用パスワード：`preview`
- 入力して「ログイン」→ レポート一覧が表示
- サンプル記事「レポートを読む →」から記事ページへ
- ヘッダー右上「ログアウト」で初期状態に戻る

**制約**：今回は UI のみ。ログインしていなくても `report-sample-01.html` に直接アクセスすると（JS がログイン画面に飛ばしますが、ネットワーク上は HTML が返っています）本番ではそれをサーバー側で止めます。
