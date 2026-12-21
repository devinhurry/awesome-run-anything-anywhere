// Reviewed primary-source evidence; each item links to the source.
export default [
  {
    "project": "macnativegames",
    "game": {
      "sourceId": "01007EF00011E000",
      "title": "The Legend of Zelda: Breath of the Wild",
      "edition": null,
      "sourcePlatform": "Nintendo Switch",
      "hostPlatform": "macOS",
      "compatibility": "observed-gameplay",
      "build": "1.6.0",
      "source": {
        "url": "https://github.com/ly05010419/MacNativeGames/blob/737c3f2a345fce5345beec2d8ab363baf45a0f2e/docs/test-records.md#breath-of-the-wild",
        "scope": "upstream"
      },
      "notes": "Upstream runtime test. Frame interpolation settings were discussed, but the published 30-minute number does not say which mode was active.",
      "observations": [
        {
          "device": "Apple M4 Mac (model unspecified)",
          "os": null,
          "build": null,
          "testDate": null,
          "method": "developer-benchmark",
          "fps": 95,
          "fpsMetric": "approximate-session-reported",
          "frameMode": "unspecified-output",
          "conditions": "Upstream reports about 95 FPS over 30 minutes on the Great Plateau; interpolation mode is not specified for this run.",
          "source": {
            "url": "https://github.com/ly05010419/MacNativeGames/blob/737c3f2a345fce5345beec2d8ab363baf45a0f2e/docs/test-records.md#breath-of-the-wild",
            "scope": "upstream"
          }
        }
      ]
    }
  },
  {
    "project": "nxnative",
    "game": {
      "sourceId": "01007EF00011E000",
      "title": "The Legend of Zelda: Breath of the Wild",
      "edition": null,
      "sourcePlatform": "Nintendo Switch",
      "hostPlatform": "macOS",
      "compatibility": "observed-gameplay",
      "build": null,
      "source": {
        "url": "https://github.com/seedds/nxnative/issues/71",
        "scope": "individual"
      },
      "notes": "Historical observation. The same reporter followed up after rebuilding from upstream main.",
      "observations": [
        {
          "device": "Apple M1 Pro (16 GB)",
          "os": null,
          "build": null,
          "testDate": null,
          "method": "report-without-number",
          "fps": null,
          "conditions": "Reported severe FPS drops while running; the moving scene had no stated measured FPS. A later follow-up recorded 59.94 FPS.",
          "source": {
            "url": "https://github.com/seedds/nxnative/issues/71",
            "scope": "individual"
          }
        }
      ]
    }
  }
];
