# DeployKit

[Live demo](https://deploykit.brimble.app) · [Tutorial](TUTORIAL.md) · [Developer experience review](DEVELOPER-EXPERIENCE.md) · [Release checks](docs/RELEASE.md)

DeployKit walks first-time developers through six deployment checks. Select a task to update your score, expand a troubleshooting guide, or export a text checklist for your release notes. A completed checklist cannot guarantee production readiness.

[Watch the 19-second walkthrough](docs/DeployKit-demo.mp4) · [Mobile screenshot](docs/mobile.png)

![Desktop demonstration with three of six tasks completed](docs/desktop.png)

## Run locally

Open `index.html` in a browser with JavaScript enabled for a quick preview. To test persistence on a consistent origin, run these commands with Git and Python 3 installed.

```sh
git clone https://github.com/jesoamakaagugo2-lang/deploykit.git
cd deploykit
python3 -m http.server 8000 --bind 127.0.0.1
```

On Windows, use `py -3` in place of `python3`. Visit [the local demo](http://127.0.0.1:8000). Select one task and refresh. You should still see 17%. Stop the server with Ctrl+C.

## Save and recover progress

The browser stores task numbers under `deploykit-v1` for this origin and profile. Selections do not sync between devices. If storage fails, export a copy before leaving. **Undo reset** restores the last cleared selection until you change a checkbox or reload. The text export is a record, with no import feature. Never include credentials in public project files.

## Deploy on Brimble

The original app was deployed on 30 November 2026. For a new deployment, import your own GitHub copy, select the branch containing the intended revision (normally `main`) and serve the repository root as a static site. The entry file is `index.html`. There is no runtime installation, build step, backend or environment variable. The Node packages support development tests only. If the host detects Node, explicitly choose static hosting and verify the output contains the root HTML.

Check the dashboard and deployment logs for the actual configuration. Follow the [tutorial](TUTORIAL.md) to verify the public URL.

## Run regression tests

Use Node.js 22, npm and Python 3 available as `python3` on Linux or macOS. Windows users can use WSL.

```sh
npm ci
npx playwright install --with-deps chromium
npm test
```

Playwright starts a temporary server on port 8139. GitHub Actions runs the local tests on pushes and pull requests. The workflow contains no deployment step. See [release checks](docs/RELEASE.md) for optional live testing.

## Credits

Jesoamaka Ivy Agugo · [MIT licence](LICENSE)

Independent, AI-assisted educational project. Brimble does not author this guide.
