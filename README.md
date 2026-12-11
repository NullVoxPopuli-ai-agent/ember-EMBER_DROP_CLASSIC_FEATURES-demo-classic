# ember-EMBER_DROP_CLASSIC_FEATURES-demo-classic

A classic ember-cli app ([`@ember-tooling/classic-build-app-blueprint`](https://github.com/ember-cli/ember-cli/tree/master/packages/app-blueprint)) with the `UNSTABLE_EMBER_DROP_CLASSIC_FEATURES` build flag on.

```bash
pnpm install
pnpm start
```

The page shows "classic features dropped". To see "classic features present", remove the `autoImport` option and restart.

## How the flag is set

In a classic app, `ember-auto-import` bundles `ember-source` with webpack. `ember-cli-build.js` gives webpack the flag:

```js
const webpack = require("webpack");

const app = new EmberApp(defaults, {
  autoImport: {
    webpack: {
      plugins: [
        new webpack.DefinePlugin({
          "import.meta.env.UNSTABLE_EMBER_DROP_CLASSIC_FEATURES": "true",
        }),
      ],
    },
  },
});
```

## Changes from the generated app

- `app/services/store.js` uses `useRecommendedStore` from `@warp-drive/core`. The generated `useLegacyStore` from `@warp-drive/legacy` calls `computed`, so the first route that injects the store fails with `computed is not a function`.
- `app/flag-probe.js` checks whether `computed` from `@ember/object` is `undefined`. The application template shows the result in `#flag-state`.
- The renamed flag is not in a published `ember-source` yet. `ember-source.tgz` is packed from ember.js `main` at 14dd9dd6b0, and a `pnpm.overrides` entry in `package.json` installs it.

Generated with `npx ember-cli@7.4.0 new classic-app -b @ember-tooling/classic-build-app-blueprint@7.4.0 --pnpm`.

---

# classic-app

This README outlines the details of collaborating on this Ember application.
A short introduction of this app could easily go here.

## Prerequisites

You will need the following things properly installed on your computer.

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/)
- [pnpm](https://pnpm.io/)
- [Ember CLI](https://cli.emberjs.com/release/)
- [Google Chrome](https://google.com/chrome/)

## Installation

- `git clone <repository-url>` this repository
- `cd classic-app`
- `pnpm install`

## Running / Development

- `pnpm start`
- Visit your app at [http://localhost:4200](http://localhost:4200).
- Visit your tests at [http://localhost:4200/tests](http://localhost:4200/tests).

### Code Generators

Make use of the many generators for code, try `ember help generate` for more details

### Running Tests

- `pnpm test`
- `pnpm test:ember --server`

### Linting

- `pnpm lint`
- `pnpm lint:fix`

### Building

- `pnpm ember build` (development)
- `pnpm build` (production)

### Deploying

Specify what it takes to deploy your app.

## Further Reading / Useful Links

- [ember.js](https://emberjs.com/)
- [ember-cli](https://cli.emberjs.com/release/)
- Development Browser Extensions
  - [ember inspector for chrome](https://chrome.google.com/webstore/detail/ember-inspector/bmdblncegkenkacieihfhpjfppoconhi)
  - [ember inspector for firefox](https://addons.mozilla.org/en-US/firefox/addon/ember-inspector/)
