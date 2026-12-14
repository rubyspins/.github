<p align="center">
  <a href="https://rubyspins.org/ja/">
    <img src="https://rubyspins.org/assets/ruby-still.png" alt="" width="160">
  </a>
</p>

<h1 align="center">さあ、Ruby をスピンアップ！</h1>

<p align="center">
  <strong>いつもの Ruby をそのまま書く。ネイティブバイナリで届ける。</strong><br>
  CRuby で動き、<a href="https://github.com/matz/spinel">Spinel</a> で事前コンパイルできる、小さく独立した Ruby ライブラリ群。
</p>

<p align="center">
  <a href="https://rubyspins.org/ja/">rubyspins.org</a> ·
  <a href="https://github.com/rubyspins">English</a> ·
  <a href="#ライブラリ">ライブラリ</a> ·
  <a href="#一緒に作る">一緒に作る</a>
</p>

---

## 少ないほど、いい。

Ruby のシンプルさをネイティブアプリケーションへ届ける、小さく独立したライブラリを作っています。なじみのある API、予測可能な振る舞い、最小限の依存関係こそが、作りやすく理解しやすく保守しやすいソフトウェアを生むと考えています。

| | |
| --- | --- |
| 💎 **Ruby ファースト。** | なじみがあり表現力豊かな API で、素直な Ruby を書けます。 |
| ⚡ **標準で高速。** | CRuby で動かすことも、Spinel で事前コンパイルすることもできます。 |
| 🪶 **小さく設計。** | 必要なものだけを使い、余計なものは残しません。 |

## ライブラリ

| プロジェクト | 概要 | gem |
| --- | --- | --- |
| **[Road](https://github.com/rubyspins/road)** | Sinatra 風のルーティング、型付きパラメータ、セッション、事前コンパイル ERB を備えた小型 Web フレームワーク。CRuby（Rack）でも Spinel の単一ネイティブバイナリでも動作し、Spinoff なしで単独利用できます。 | `gem "road"` |
| **[Spinoff](https://github.com/rubyspins/spinoff)** | Sequel 風の SQLite データセット、バインドクエリ、既存の `schema_info` 履歴を引き継ぐマイグレーションを提供。Road と組み合わせても単体でも使えます。 | `gem "spin-off"` · `require "spinoff"` |
| **[spinel-check](https://github.com/rubyspins/spinel-check)** | Ruby プロジェクトを Spinel でビルド・テストする再利用可能な GitHub Action。 | Action |

どちらの gem も 1.0 前のバージョンです。CRuby 3.3・3.4・4.0 でテストし、macOS arm64 と Linux amd64 でネイティブビルドを確認しています。

## コード例

```ruby
# app.rb — Road
require "road"
require_relative "db"

class App < Road
  get "/hello/:name" do |name|
    text "Hello, #{name}!"
  end

  get "/items/:id(int)" do |id|
    item = DB[:items].where(id: id).first
    halt 404, { error: "not_found" } unless item
    { id: item["id"], name: item["name"] }
  end
end
```

```ruby
# db.rb — Spinoff
require "spinoff"

DB = Spinoff.sqlite("app.sqlite3")

DB[:items]
  .where("price > ?", 100)
  .order(Spinoff.desc(:price))
  .all
```

開発中は同じコードを `ruby` で実行し、デプロイ時には小さなネイティブ実行ファイルにコンパイルできます。空のディレクトリから動かせる完全な例は [Road の入門ガイド](https://github.com/rubyspins/road/blob/main/docs/getting-started.md)（英語）をご覧ください。

## 一緒に作る

初日からオープンソースです。gem を試す、Issue を開く、小さな PR を送るだけでも歓迎します。

- **Spinel 互換の gem を作る。** 小さな Ruby メソッド 1 つから始めましょう。CRuby で動かし、それを呼ぶプログラムを Spinel でコンパイルして結果を比べ、検証したバージョンを共有してください。まずは [ライブラリ作成ガイド](https://github.com/matz/spinel/blob/master/docs/spin.md#starting-a-library) と [Spinel の制限事項](https://github.com/matz/spinel/blob/master/docs/limitations.md) から。
- **ライブラリを提案する。** 動いてほしい最小の Ruby コードと、試したこと・うまくいかなかった点を教えてください。既存 gem の小さな再現例も歓迎します。
- **互換性の問題を報告する。** 最小の Ruby コード、CRuby と Spinel のバージョン、OS とアーキテクチャ、期待した結果と実際の結果を添えてください：[Road Issues](https://github.com/rubyspins/road/issues) · [Spinoff Issues](https://github.com/rubyspins/spinoff/issues)。

セキュリティ上の問題は、各リポジトリの **Security** タブから非公開で報告してください。

## Spinel エコシステム

Ruby Spins は、Matz さんと Spinel コントリビューターの皆さんの成果の上に成り立っています。

- [Spinel](https://github.com/matz/spinel) — Ruby の AOT コンパイラ
- [SpinelGems](https://spinelgems.org) — Spinel でコンパイルできる gem
- [spin-index](https://github.com/matz/spin-index) — Spinel のパッケージインデックス
- [awesome-spinel](https://github.com/aristotelesbr/awesome-spinel) — コミュニティによる Spinel プロジェクト一覧

<p align="center"><sub>独立系 Ruby メンテナグループ · MIT ライセンス</sub></p>
