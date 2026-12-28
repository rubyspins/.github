# Contributing

Thanks for helping. Small changes are the best changes.

## Issues

Show the smallest Ruby code that fails, and include:

- CRuby version (`ruby -v`) and Spinel commit
- OS and architecture
- Expected and actual output

## Pull requests

- One change per PR. Open an issue first for anything large.
- Follow the repo's `DEVELOPING.md` for setup and checks, if it has one.
- Run `bin/lint` where there is one; `bin/lint -a` fixes most style. The rules are in [spin-lint](https://github.com/rubyspins/spin-lint).
- Add a test. For gems, behaviour must match on CRuby and in the native build.
- Add a line under `## [Unreleased]` in `CHANGELOG.md` where there is one.

By contributing you agree your work is released under the repo's MIT license.
