<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/syntax-platform/syntax/next/public/assets/syntax-pixel-banner-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/syntax-platform/syntax/next/public/assets/syntax-pixel-banner-light.png" />
    <img alt="Syntax Infra" src="https://raw.githubusercontent.com/syntax-platform/syntax/next/public/assets/syntax-pixel-banner-light.png" width="100%" />
  </picture>
</p>

<h1 align="center">Syntax Infra</h1>

<p align="center">The GitHub Pages target for Syntax pull request previews.</p>

## What Is Here

This repository holds no source code. Its `gh-pages` branch is served at [syntax-platform.github.io/syntax-infra](https://syntax-platform.github.io/syntax-infra/), and each pull request preview of Syntax lives in its own folder, such as `/syntax-infra/pr-255/`.

The preview script (`.github/scripts/deploy-preview-site.sh`) on the `main` branch of [syntax-platform/syntax](https://github.com/syntax-platform/syntax) writes and removes those folders. The rebuilt Syntax on `next` previews pull requests on a private server instead, so once `next` becomes `main` nothing will publish here.

## Contributing

Issues and pull requests go to [syntax-platform/syntax](https://github.com/syntax-platform/syntax), not here.

## License

This repository has no license file yet, so the default copyright applies. The owner will choose one licence for all Syntax repositories.
