# @jeli/cli

The command line tool for [jeli](https://gojecks.github.io/jeli-js/): create a project, run it with live reload, build it for production and generate components.

## Install

```sh
npm install -g @jeli/cli
```

Requires Node.js 24 or newer.

## Quick start

```sh
jeli create my-app      # asks whether you want an application or a library
cd my-app
jeli serve              # dev server on http://127.0.0.1:4110 with live reload
jeli build --prod       # production build
```

A new project gets `@jeli/core`, plus `@jeli/compiler-cli` and `@jeli/dev-cli` as dev dependencies. The CLI uses the copies installed in the project, so every project builds with its own versions.

## Commands

| Command | What it does |
|---|---|
| `jeli create <app-name>` | Create a new workspace. `--force` overwrites an existing folder. |
| `jeli serve [project]` | Build, serve and rebuild on every change. |
| `jeli build [project]` | Build a project from `jeli.json`. `--all` builds every project. |
| `jeli test [project]` | Run the project's tests. |
| `jeli docs [project]` | Generate documentation for the project. |
| `jeli new <type> <path>` | Generate an `element`, `directive`, `service`, `pipe`, `module` or `router`. |
| `jeli update [packages...]` | Check npm for newer `@jeli/*` versions and update `package.json`. |
| `jeli remove <project>` | Remove a project from the workspace. |
| `jeli info` | Print environment details for bug reports. |

Run `jeli <command> --help` for every option.

### serve

```sh
jeli serve --port 8080 --open
jeli serve --ssl --cert cert.pem --key key.pem
jeli serve --proxy http://localhost:3000   # forward requests the dev server can't answer
```

Other options: `--host`, `--gzip`, `--username`/`--password` (basic auth), `-t <seconds>` (connection timeout) and `--configuration <name>`.

### build

```sh
jeli build                           # the default project
jeli build admin --prod              # one project, production mode
jeli build --configuration staging   # use configurations.staging from jeli.json
```

Other options: `--version`, `--baseHref`, `--assetURL` and `-f, --cwd <folder>`.

### new

```sh
jeli new element components/user-card
jeli new s services/api --skip-tests
jeli new c pages/home -c mers   # module, element, router and service at once
```

Types can be shortened to their first letter (`e`, `d`, `s`, `p`, `m`, `r`). Use `-p <project>` when the workspace has more than one project, and `-T` to skip the `.spec.js` file.

### update

```sh
jeli update --dry   # list available updates, change nothing
jeli update -y      # update without asking
jeli update --all   # include every caret-range dependency, not only @jeli/*
```

## jeli.json

Each workspace has a `jeli.json` that lists its projects:

```json
{
  "projects": {
    "my-app": { "type": "application", "sourceRoot": "src", "buildOptions": { "sass": true } }
  },
  "resolve": { "alias": {} },
  "default": "my-app"
}
```

Build options such as `sass`, `compiledBindings`, `i18n`, `chunkManifest` and `warnings` are described in the [guide](https://gojecks.github.io/jeli-js/guide/#build-options).

## Links

- [Guide](https://gojecks.github.io/jeli-js/guide/)
- [API reference](https://gojecks.github.io/jeli-js/api/)
- [Source and issues](https://github.com/gojecks/jeli-cli)

## License

MIT
