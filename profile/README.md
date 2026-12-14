<p align="center">
  <a href="https://rubyspins.org">
    <img src="https://rubyspins.org/assets/ruby-still.png" alt="" width="160">
  </a>
</p>

<h1 align="center">Let's spin up Ruby!</h1>

<p align="center">
  <strong>Write the Ruby you know and love. Ship native binaries.</strong><br>
  Small, independent Ruby libraries that run on CRuby and compile ahead of time with <a href="https://github.com/matz/spinel">Spinel</a>.
</p>

<p align="center">
  <a href="https://rubyspins.org">rubyspins.org</a> ·
  <a href="https://github.com/rubyspins/.github/blob/main/profile/README.ja.md">日本語</a> ·
  <a href="#projects">Projects</a> ·
  <a href="#build-with-us">Build with us</a>
</p>

---

## Less is better.

We build small, independent libraries that bring Ruby's simplicity to native applications. Familiar APIs, predictable behaviour and minimal dependencies make software easier to build, understand and maintain.

| | |
| --- | --- |
| 💎 **Ruby first.** | Write idiomatic Ruby with familiar, expressive APIs. |
| ⚡ **Fast by default.** | Run on CRuby or compile ahead of time with Spinel. |
| 🪶 **Small by design.** | Use what you need. Leave the rest behind. |

## Projects

| Project | What it is | Gem |
| --- | --- | --- |
| **[Road](https://github.com/rubyspins/road)** | Minimal web framework with Sinatra-like routes, typed params, sessions and precompiled ERB. Runs on CRuby (Rack) or compiles into a native binary. Works standalone. | `gem "road"` |
| **[Spinoff](https://github.com/rubyspins/spinoff)** | Sequel-inspired SQLite toolkit: datasets, bound queries and compiled-in migrations that keep your existing `schema_info` history. Use it with Road or on its own. | `gem "spin-off"` · `require "spinoff"` |
| **[spinel-check](https://github.com/rubyspins/spinel-check)** | Reusable GitHub Action that builds and tests Ruby projects with Spinel. | Action |

Both gems are pre-1.0 and tested on CRuby 3.3, 3.4 and 4.0, with native builds on macOS arm64 and Linux amd64.

## A taste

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

The same code runs under `ruby` during development and compiles into a small native executable for deployment. See the [Road getting started guide](https://github.com/rubyspins/road/blob/main/docs/getting-started.md) for a version that runs from a clean directory.

## Build with us

Open source from day one. Try the gems, file an issue or send a small pull request.

- **Build a compatible gem.** Start with one small Ruby method. Run it on CRuby, compile a program that calls it with Spinel, compare the results and share which versions you tested. The [Spinel library guide](https://github.com/matz/spinel/blob/master/docs/spin.md#starting-a-library) and [limitations](https://github.com/matz/spinel/blob/master/docs/limitations.md) are the place to start.
- **Suggest a library.** Show the smallest Ruby example you wish worked, what you tried and where it fell short. A failing example for an existing gem is welcome too.
- **Report a compatibility issue.** Include minimal Ruby code, CRuby and Spinel versions, OS and architecture, and expected versus observed output: [Road issues](https://github.com/rubyspins/road/issues) · [Spinoff issues](https://github.com/rubyspins/spinoff/issues).

Please report security problems privately through each repository's **Security** tab.

## The Spinel ecosystem

Ruby Spins stands on the work of Matz and the Spinel contributors.

- [Spinel](https://github.com/matz/spinel) — the Ruby AOT compiler
- [SpinelGems](https://spinelgems.org) — gems that compile with Spinel
- [spin-index](https://github.com/matz/spin-index) — the Spinel package index
- [awesome-spinel](https://github.com/aristotelesbr/awesome-spinel) — community list of Spinel projects

<p align="center"><sub>Independent Ruby maintainers · MIT License</sub></p>
