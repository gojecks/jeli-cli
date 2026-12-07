# @jeli/dev-cli

The development server and build runner behind `jeli serve`, `jeli build`, `jeli test` and `jeli docs` in [jeli](https://gojecks.github.io/jeli-js/) projects.

Most projects don't use this package directly: [`@jeli/cli`](https://www.npmjs.com/package/@jeli/cli) installs it as a dev dependency and runs it for you.

## Install

```sh
npm install --save-dev @jeli/dev-cli
```

Requires Node.js 24 or newer.

## What it does

- **Dev server:** serves the build with single-page-app routing, gzip, HTTPS, basic auth and a fallback proxy.
- **Live reload:** pushes reload and error messages to the browser over a WebSocket. A failed build shows an error overlay instead of stopping the server.
- **Watch mode:** rebuilds only what changed. Changes that arrive during a build are queued, and files read with `require()` (such as JSON) are watched too.
- **Builds, tests and docs:** runs the compiler for one project or all of them, plus the project's tests and documentation.

## Usage

Through the CLI:

```sh
jeli serve                      # http://127.0.0.1:4110
jeli serve --port 8080 --open
jeli serve --ssl --cert cert.pem --key key.pem
jeli serve --proxy http://localhost:3000
```

Run `jeli serve --help` for every option.

## Links

- [Guide](https://gojecks.github.io/jeli-js/guide/)
- [Source and issues](https://github.com/gojecks/jeli-cli)

## License

MIT
