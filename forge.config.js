const config = {
  packagerConfig: {
    name: "Sidekick",
    darwinDarkModeSupport: "true",
    osxSign: {
      identity: 'Developer ID Application: Juan Camilo Gonzalez Franco (GDXA6SNN9D)',
      hardenedRuntime: true,
      entitlements: 'entitlements.plist',
      'entitlements-inherit': 'entitlements.plist',
      'gatekeeper-assess': false,
    },
    packageManager: 'yarn'
  },
  makers: [
    {
      name: "@electron-forge/maker-dmg",
      config: {
        format: "ULFO",
        platforms: ["darwin"]
      }
    },
    {
      name: "@electron-forge/maker-wix",
      config: {
        ui: {
          template: `<UIRef Id="WixUI_Minimal" />`
        }
      }
    }
  ]
};

function notarizeMaybe() {
  if (process.platform !== 'darwin') {
    return;
  }

  if (!process.env.APPLE_ID || !process.env.APPLE_ID_PASSWORD) {
    console.warn(
      'Should be notarizing, but environment variables APPLE_ID or APPLE_ID_PASSWORD are missing! check your secrets',
    );
    return;
  }

  config.packagerConfig.osxNotarize = {
    appBundleId: 'com.sidekick',
    appleId: process.env.APPLE_ID,
    appleIdPassword: process.env.APPLE_ID_PASSWORD,
    ascProvider: 'TL6XWMMVRD',
  };
}

notarizeMaybe();

module.exports = config;
