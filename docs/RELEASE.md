# DeployKit release checks

## 12 December 2026 · Local candidate based on f557338

The author recorded ten manual passes on 30 November. The December review verified nine application checks in desktop Chrome. The original public HTML matched GitHub revision f557338. Its SHA-256 was `fe415b1248648bb17bd65239bfdb907ed254c7344b13e54874e9a1fd06886b8f`.

The new candidate adds recovery after reset, storage warnings, accessible progress naming, developer resources, mobile spacing and formatted source. It retains the original storage key and task order. The screenshots and silent walkthrough show this candidate.

### Verification

- Local Chromium passed 12 automated tests covering scores, reload, reset, undo, keyboard use, export filename and contents, guides, resource destinations, unavailable and corrupt storage, page errors and layout.
- Layout checks covered 320, 390, 768 and 1280 CSS pixels. Touch emulation covered 320 and 390 pixels.
- The mobile test also passed against a downloaded copy of the original live HTML. Direct mobile navigation in the automation browser encountered a proxy certificate error. Physical devices and other browser engines remain unverified.
- The candidate has not been committed or deployed. The hosted workflow has not run yet.

### Publishing checklist

Before publishing, record the current Brimble deployment ID and known-good revision. Check the connected branch, source root, static output, build settings and automatic deployment behavior. Confirm whether a push will publish automatically. The repository does not establish those dashboard values.

After publishing, record the new deployment ID, commit, date and URL. Compare HTML hashes using the [tutorial](../TUTORIAL.md). Run the following command in a POSIX shell.

```sh
LIVE_URL=https://deploykit.brimble.app/ npm test -- -g 'mobile touch'
```

This exercises the public site in isolated browser contexts. For offline comparison, substitute `REPLAY_HTML=/absolute/path/to/downloaded.html` for the LIVE_URL assignment. Replay tests only the saved file.

Repeat the tutorial checks on the live release. If a critical interaction breaks, pause the rollout and restore the recorded working deployment through the available hosting controls or redeploy its revision with approval. Repeat verification after recovery.
