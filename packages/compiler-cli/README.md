# @jeli/compiler-cli

The build compiler for [jeli](https://gojecks.github.io/jeli-js/) applications and libraries. It turns your modules, components and templates into browser bundles.

Most projects don't use this package directly: [`@jeli/cli`](https://www.npmjs.com/package/@jeli/cli) installs it as a dev dependency and runs it for `jeli build` and `jeli serve`.

## Install

```sh
npm install --save-dev @jeli/compiler-cli
```

Requires Node.js 24 or newer.

## What it does

- **Templates:** compiles component templates at build time, as JIT (a compact view description) or AOT (direct DOM builder calls).
- **Scoped styles:** each component's CSS only applies to its own template. `:global(...)` opts a rule out.
- **Styles:** PostCSS with nesting and autoprefixer. Set `buildOptions.sass: true` to compile `.scss`/`.sass` with Dart Sass.
- **Lazy loading:** `lazyload('./path')` splits a module into its own chunk. `buildOptions.chunkManifest` writes a map of module → chunk file.
- **Library builds:** UMD, minified UMD with a source map, an ES module, and a `metadata.json` that other jeli builds read.
- **Template warnings:** prints `file:line [rule]` for template patterns that compile but render wrong. Turn them off with `buildOptions.warnings: false`.
- **Text keys:** `buildOptions.i18n` collects every [@jeli/i18n](https://www.npmjs.com/package/@jeli/i18n) key with its default text into `i18n.json`.

## Usage

Build through the CLI:

```sh
jeli build            # default project in jeli.json
jeli build --all      # every project
jeli build --prod
```

Running the `jeli-compiler` binary directly skips steps that only the CLI performs, such as including global Sass stylesheets, so prefer `jeli build`.

## Configuration

The compiler reads `jeli.json`. Project settings and every build option are described in the [guide](https://gojecks.github.io/jeli-js/guide/#build-options).

## Links

- [Guide](https://gojecks.github.io/jeli-js/guide/)
- [Source and issues](https://github.com/gojecks/jeli-cli)

## License

MIT
