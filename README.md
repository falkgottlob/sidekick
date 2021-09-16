# Sidekick platform

The new AIO platform for running your healthcare web-apps on desktop.

Modern and lightweight boilerplate built with electron, typescript and webpack.

This project was generated using Nx and nx-electron.

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/nrwl/nx/master/images/nx-logo.png" width="300"></p>

Nx supports many plugins which add capabilities for developing different types of applications and different tools.

These capabilities include generating applications, libraries, etc as well as the devtools to test, and build projects as well.

## Major technologies

- [Nx](https://nx.dev)
- [Electron 13](https://www.electronjs.org/)
- [Node.js 14.17.1](https://nodejs.org/)
- [Webpack 5](https://webpack.js.org/)
- [Nx Electron](https://github.com/bennymeg/nx-electron) provides builders and schematics for Electron inside Nx
- Typescript and Prettier are used to improve the developer experience

## Pre requisites

- Install Volta (`curl https://get.volta.sh | bash`)

## Getting Started

1. Clone this repo

2. Install rust following the [onboarding documentation](https://onboarding.commure.com/setup/setup.html) section under **Rust**. Needed to install BlueJay.

3. In Windows you might need to install phython as well.

4. Install dependencies by running `yarn`.

If you run into issues check the [Troubleshooting Guide](#troubleshooting-guide) below

5. Load Google Auth client credentials.
   Search for _Sidekick development env variables_ in 1Password. Copy the `client_id` and `client_secret` into your `.env` file.

   > `.env` file shold be placed at the root of the monorepo

6. Run with live reload server

```sh
yarn start
```

## Folder structure

```
├── .github                            //- Github actions workflows config
├── apps                               //- Monorepo apps
│   ├── marketplace                    //- Angular app for App Marketplace
│   ├── marketplace-e2e
│   ├── sidekick                       //- Frontend components for the Electron app
│   ├── sidekick-e2e
│   └── sidekick-electron              //- Backend modules for the Electron app
├── dist                               //- Generated bundles on build time
│   ├── apps
│   ├── executables                    //- Windows and macOS built executables
│   └── libs
├── libs                               //- Libraries shared between apps
│   ├── sidekick-components
│   ├── sidekick-components-angular    //- Shared components library
│   └── sidekick-components-react
├── node_modules
├── tools                              //- Scripts that act on our code base.
│   ├── executors                      //- Builder and Maker
│   └── generators                     //- File modifying scripts
├── babel.config.json                  //- Babel config
├── jest.config.js
├── jest.preset.js
├── lefthook.yml                       //- Pre-push hook config
├── nx.json                            //- Extra information about projects
├── package.json
├── tsconfig.base.json                 //- Global TypeScript settings
├── workspace.json                     //- Definition of how executors run over projects
```

## Packaging

[Electron-builder](https://www.electron.build/) is our go tool for building packaging and distribution. It is included inside Nx-Electron out of the box.

## _Installers_

Running the installation maker job is easy, just run `yarn make` and it will magically do the job, wether you are on a mac or a windows device, Electron Builder will detect the platform and build for it.

### _OS-X_

The output package is a `.dmg` file and it will be located inside the `dist/executables/` folder.

The signature and notarization will fail, please ignore it, at the moment we are working on a better strategy so all devs can sign the packages locally.

### _WINDOWS_

The output package is a `.exe` file and it will be located inside the `dist/executables/` folder.

## Nx Tooling

### _Generate an application_

Run `yarn nx g @nrwl/react:app my-app` to generate an application.

> You can use any of the plugins above to generate applications as well.

When using Nx, you can create multiple applications and libraries in the same workspace.

### _Generate a library_

Run `yarn nx g @nrwl/react:lib my-lib` to generate a library.

> You can also use any of the plugins above to generate libraries as well.

Libraries are shareable across libraries and applications. They can be imported from `@commure/sidekick-mylib`.

### _Create and execute a generator_

Run `yarn nx g @nrwl/workspace:workspace-generator my-generator` to create a generator.

Run `yarn nx workspace-generator ny-generator` to execute a generator.

### _Build_

Run `yarn nx build my-app` to build the project. The build artifacts will be stored in the `dist/` directory. Use the `--prod` flag for a production build.

Run `yarn build:libraries` to build the shared components library. The build artifacts will be stored within the `dist/` directory. This command is initiated as part of the `yarn start` script.

### _Running unit tests_

Run `yarn nx test my-app` to execute the unit tests via [Jest](https://jestjs.io).

Run `yarn affected:test` to execute the unit tests affected by a change.

### _Understand the workspace_

Run `nx dep-graph` to see a diagram of the dependencies of your projects.

## Troubleshooting Guide

When trying to run `yarn` and you have recently migrated from MacOS Catalina to BigSure you may get errors like these

```sh
No receipt for 'com.apple.pkg.CLTools_Executables' found at '/'.

No receipt for 'com.apple.pkg.DeveloperToolsCLILeo' found at '/'.

No receipt for 'com.apple.pkg.DeveloperToolsCLI' found at '/'.

gyp: No Xcode or CLT version detected!
gyp ERR! configure error
```

If you have already installed Xcode command line tools try these steps. The second one worked for me on Mac OS Bigsur recently upgraded from BigSur

```sh
sudo xcode-select --reset
```

If the above command doesn't work then follow these steps. The tried and true paradigm of uninstall & reinstall, or turn it off and back on technique (this worked for me):

```sh
xcode-select --print-path
```

Take a note of the path Xcode command line tools are installed in and then run this command to uninstall

```sh
sudo rm -rf <Path printed out from above command>
# Reinstall
xcode-select --install
```

### Bluejay

⚠️ Currently disabled -> https://commure.atlassian.net/browse/PLAT2-8427 ⚠️

When pulling new changes to `bluejay` (the native module associated with Sidekick),
you will need to run `yarn upgrade bluejay` in the root directory to force `yarn`
to build and use new changes to that package. This is something that we should
improve in the future.

## Contributing

Pull requests are always welcome 😃.

### - Recomendations

Please add to your commits;
feat: your feature,
bug: your fix,
or chore: your chore work,

if possible. Try to rebase multiple commits on final PR, or make use of `git commit --amend`

## License

TBD

# ADITIONAL INFO

### | Previously Archived Repos

- [Sidecar](https://github.com/commure/sidecar)
- [cupcake-crew](https://github.com/commure/cupcake-crew)
- [cupcake-crew-electron](https://github.com/commure/cup-cake-crew-electron)

### | Jira Epic

[PLAT2-7171](https://commure.atlassian.net/browse/PLAT2-7171)

### | Coda Doc

[Coda doc](https://coda.io/d/Sidekick_dsOHRton2lb/Overview_suZQt#_lud7i)

### | Feature flags

`libs/sidekick-utils/src/lib/feature-flags.ts`
We do not have a current feature flag system for this electron app, however we do want to implement one. This ticket item is in the Bugs / Tech Debt Epic: [PLAT2-8272](https://commure.atlassian.net/browse/PLAT2-8272?atlOrigin=eyJpIjoiZGRkMmYzMDQ2MjEzNGM3NTg3NTUwZWYwNTkzODY5MDkiLCJwIjoiaiJ9)

For lack of a better phrase, the following are mock feature flags:
**_isDevBypassLoginFeatureFlag_**: When true a sidekick developer can persist login credentials past app quit. Each developer will need to login once and anytime there is a force logout due to access token expiry. This will allow developers to restart the app multiple times without having to login each time.
