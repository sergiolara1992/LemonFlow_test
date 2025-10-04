const { defineConfig } = require("cypress");

module.exports = defineConfig({
  chromeWebSecurity: false,
  video: true,
  videosFolder: "cypress/videos",

  viewportWidth: 1920,
  viewportHeight: 1080,

  e2e: {
    baseUrl: "https://www.lemontech.com/",
    setupNodeEvents(on, config) {},
  },
});
