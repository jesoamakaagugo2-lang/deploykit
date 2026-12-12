const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  workers: 1,
  timeout: 15000,
  use: {
    baseURL: "http://127.0.0.1:8139",
    launchOptions: { executablePath: process.env.CHROME_BIN },
  },
  webServer: {
    command: "python3 -m http.server 8139 --bind 127.0.0.1",
    url: "http://127.0.0.1:8139",
    stderr: "ignore",
  },
});
