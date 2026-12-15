<p align="center">
  <a href="https://rubyspins.org"><img src="https://github.com/rubyspins/.github/raw/main/profile/logo.png" alt="Ruby Spins" width="180"></a>
</p>

<h1 align="center">Let's spin up Ruby!</h1>

<p align="center">
  Write the Ruby you know and love. Ship native binaries.<br>
  <a href="https://rubyspins.org">rubyspins.org</a> · <a href="https://github.com/rubyspins/.github/blob/main/profile/README.ja.md">日本語</a>
</p>

## Less is better.

Small, independent libraries that run on CRuby and compile with [Spinel](https://github.com/matz/spinel).

💎 **Ruby first** · ⚡ **Fast by default** · 🪶 **Small by design**

## Projects

| | | |
| --- | --- | --- |
| **[Spin Road](https://github.com/rubyspins/spin-road)** | Minimal web framework: routes, typed params, sessions, precompiled ERB | `gem "spin-road"` |
| **[Spinoff](https://github.com/rubyspins/spinoff)** | Sequel-inspired SQLite datasets and migrations | `gem "spin-off"` |
| **[spinel-check](https://github.com/rubyspins/spinel-check)** | GitHub Action to build and test with Spinel | Action |

```ruby
class App < Road
  get "/items/:id(int)" do |id|
    item = DB[:items].where(id: id).first
    halt 404, { error: "not_found" } unless item
    { id: item["id"], name: item["name"] }
  end
end
```

Run it with `ruby` while you develop. Ship it as one small binary.

## Build with us

Try a gem, open an issue with the smallest failing example, or send a small PR. Report security issues privately through each repo's **Security** tab.

Built on [Spinel](https://github.com/matz/spinel) by Matz and contributors · [SpinelGems](https://spinelgems.org) · [spin-index](https://github.com/matz/spin-index) · [awesome-spinel](https://github.com/aristotelesbr/awesome-spinel)
