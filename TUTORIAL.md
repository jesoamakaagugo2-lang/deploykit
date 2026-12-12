# From GitHub to Live: Deploy Your First Web Application with Brimble

By Jesoamaka Ivy Agugo | Beginner-friendly technical tutorial

[Live demo](https://deploykit.brimble.app) · [Source code](https://github.com/jesoamakaagugo2-lang/deploykit)

DeployKit is an interactive deployment readiness toolkit. This walkthrough uses it to explain how a static application moves from source control to cloud hosting.

## 1. Prepare your application
You need a GitHub account, a Brimble account and a repository containing an entry file. DeployKit uses HTML, CSS and JavaScript in a single index.html file, with no external dependencies, backend or database. Open the file locally and test its interactions before deploying.

## 2. Prepare your repository
Create a GitHub repository and commit index.html, README.md and optionally a licence. DeployKit uses the main branch. Check that the entry file is at the repository root.

## 3. Connect Brimble
Sign into Brimble. From the new project screen choose Import Git repository, select GitHub, authorize the integration and select your repository. Grant only the repository access needed for the project.

## 4. Configure and deploy
For this example, the intended source branch is main, the source directory is the repository root and the entry file is index.html. No build command or environment variables are needed for this particular application. Select static hosting where offered. Dashboard labels may vary; verify the actual configuration before deploying. Start deployment, inspect its status and open the resulting public URL.

## 5. Verify the release
A successful deployment status is only the beginning. The author reported passing all ten checks on the live DeployKit application on 30 November 2026:

| Check | Expected result |
|---|---|
| Public URL | Page loads over HTTPS |
| Checklist | Six items appear |
| Single selection | Progress reaches 17% |
| All selections | Progress reaches 100% |
| Refresh | Selections persist in the same browser |
| Export | Text summary downloads |
| Reset | Progress returns to zero |
| Troubleshooting | Details expand |
| Mobile | Layout remains usable |
| Console | No errors observed during testing |

Browser storage is local to the browser and origin; it is not account synchronization.

## 6. Troubleshoot
- Build failure: inspect the first meaningful error in the deployment logs; check dependencies and build commands if applicable.
- 404: check branch, source directory, output directory and entry file.
- Broken interactions: inspect the browser console and reproduce locally.
- Configuration errors: verify required settings; never expose secrets in client-side code.

## Takeaway
Deployment is a repeatable workflow: prepare, commit, configure, deploy and verify. Use DeployKit to track those steps, but remember that checklist completion alone does not guarantee production readiness.

This is an independent educational demonstration, not official Brimble documentation. The application and article were prepared with AI assistance; account setup, deployment and functional testing were performed by the author. Exact dashboard configuration labels and screenshots have not been independently verified.

## Repeat the checks after a change

1. Run the [local tests](README.md#run-regression-tests) from the revision you intend to publish. Record the output of `git rev-parse HEAD`.
2. Use a fresh browser profile for testing so reset cannot clear existing work. Select three tasks, refresh and verify 50%. Export the summary and check for three checked and three unchecked rows.
3. Reset and select **Undo reset**. Confirm 50% returns. Reset again and refresh to confirm 0%.
4. At 320 and 390 CSS pixels, tap tasks and expand the troubleshooting guide. Check for clipped labels or horizontal scrolling. Repeat with Tab, Space and Enter on desktop.
5. After an approved release, compare the deployed page to the intended file from the repository root on Linux.

```sh
curl --fail --silent --show-error https://deploykit.brimble.app/ -o /tmp/deploykit-live.html
sha256sum index.html /tmp/deploykit-live.html
```

Matching hashes confirm identical file contents. If they differ, inspect the HTML differences and check the deployed revision, cache and any hosting transformations. Record the deployment ID separately. See [release checks](docs/RELEASE.md).
