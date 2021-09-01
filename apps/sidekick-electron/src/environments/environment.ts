declare const __BUILD_VERSION__: string;

export const environment = {
  production: false,
  version: __BUILD_VERSION__,
  /* WARNING: Please do not modifiy or remove the next couple of
  properties (googleClient...) They are needed to be replaced by
  CI when packaging executables (yarn update:envs) */
  googleClientId: "",
  googleClientSecret: "",
  sumoLogUrl: ""
};
