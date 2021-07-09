module.exports = {
  packagerConfig: {
    name: "Sidekick"
  },
  makers: [
    {
      name: "@electron-forge/maker-squirrel",
      config: {
        name: "sidekick_electron"
      }
    },
    {
      name: "@electron-forge/maker-dmg",
      config: {
        format: "ULFO"
      }
    },
    {
      name: "@electron-forge/maker-zip",
      platforms: ["darwin"]
    },
    {
      name: "@electron-forge/maker-deb",
      config: {}
    },
    {
      name: "@electron-forge/maker-rpm",
      config: {}
    },
    {
      name: "@electron-forge/maker-pkg",
      config: {}
    },
    {
      name: "@electron-forge/maker-wix",
      config: {}
    }
  ]
};
