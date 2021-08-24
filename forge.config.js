const config = {
  packagerConfig: {
    name: "Sidekick",
    darwinDarkModeSupport: "true",
    osxSign: {
      identity: "Developer ID Application: Commure, Inc. (TL6XWMMVRD)",
      hardenedRuntime: true,
      entitlements: "entitlements.plist",
      "entitlements-inherit": "entitlements.plist",
      "gatekeeper-assess": false
    },
    icon: "src/assets/installer-assets/commure-icon",
    packageManager: "yarn"
  },
  makers: [
    {
      name: "@electron-forge/maker-dmg",
      config: {
        background: "src/assets/installer-assets/installBackground.png",
        format: "ULFO",
        icon: "src/assets/installer-assets/commure-icon.icns",
        contents: [
          {
            x: 192,
            y: 240,
            type: "file",
            path: `${process.cwd()}/out/Sidekick-darwin-x64/Sidekick.app`
          },
          { x: 466, y: 240, type: "link", path: "/Applications" }
        ]
      }
    },
    {
      name: "@electron-forge/maker-wix",
      config: {
        ui: {
          template: `
          <UI>
              <UIRef Id="WixUI_Minimal" />
              <Publish Dialog="ExitDialog"
                  Control="Finish"
                  Event="DoAction"
                  Value="LaunchApplication">WIXUI_EXITDIALOGOPTIONALCHECKBOX = 1 and NOT Installed</Publish>
          </UI>
          <Property Id="WIXUI_EXITDIALOGOPTIONALCHECKBOX" Value="1" />
          <Property Id="WIXUI_EXITDIALOGOPTIONALCHECKBOXTEXT" Value="Launch Sidekick" />

          <Property Id="WixShellExecTarget" Value="[APPLICATIONROOTDIRECTORY]{{ApplicationBinary}}.exe" />
          <CustomAction Id="LaunchApplication"
              BinaryKey="WixCA"
              DllEntry="WixShellExec"
              Impersonate="yes" />
      `
        }
      }
    }
  ]
};

function notarizeMaybe() {
  if (process.platform !== "darwin") {
    return;
  }

  if (!process.env.APPLE_ID || !process.env.APPLE_ID_PASSWORD) {
    console.warn(
      "Should be notarizing, but environment variables APPLE_ID or APPLE_ID_PASSWORD are missing! check your secrets"
    );
    return;
  }

  config.packagerConfig.osxNotarize = {
    appBundleId: "com.sidekick",
    appleId: process.env.APPLE_ID,
    appleIdPassword: process.env.APPLE_ID_PASSWORD,
    ascProvider: "TL6XWMMVRD"
  };
}

notarizeMaybe();

module.exports = config;
