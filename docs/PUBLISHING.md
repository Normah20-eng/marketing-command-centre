# Publishing guide

## Published links

- [Live demo](https://normah20-eng.github.io/marketing-command-centre/)
- [GitHub profile](https://github.com/Normah20-eng)

GitHub Pages is enabled with GitHub Actions as its source. The first deployment succeeded on 11 December 2026.

## Repository

The source repository is [Normah20-eng/marketing-command-centre](https://github.com/Normah20-eng/marketing-command-centre). The instructions below also support adapting the project in a separate repository.

## Create a new repository

Use a new repository named `marketing-command-centre` under the intended account. Check for an existing repository first; do not overwrite it. Upload the project files, excluding `dist/`, `.git/` and machine-specific files. Do not include credentials or client materials.

The project has no runtime dependencies and no required environment variables. Choose an appropriate license before representing it as open source. The included CI workflow checks calculations and produces the static build; it does not publish anything.

## Host the static application

Build with:

```sh
node scripts/build.mjs
```

Publish the resulting `dist/` directory with a static host. The site uses relative asset paths and hash navigation, so no route rewrite is required. No server framework, build-time API key or database is needed.

For GitHub Pages, an optional manual workflow is included in `.github/workflows/pages.yml`. After creating the repository, enable Pages with GitHub Actions as the source, then explicitly run **Deploy portfolio to GitHub Pages** from the Actions tab. This workflow is manual-only and will not deploy on push. Verify that its deployment succeeds and the reported URL opens before adding the URL to the README or your CV.

If the hosting provider asks for a build command and output directory:

```text
Build command: node scripts/build.mjs
Output directory: dist
```

## Maintaining the published project

- Check the overview, filters, simulator, downloads and mobile layout at the actual hosted URL.
- After application changes, run the manual deployment workflow and verify the hosted result.
- Keep source/demo links current in the project and profile READMEs.
- Keep the synthetic-data disclosure prominent in the demo, README and any screenshots.

GitHub references: [profile README](https://docs.github.com/en/account-and-profile/how-tos/setting-up-and-managing-your-github-profile/customizing-your-profile/managing-your-profile-readme), [custom Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
