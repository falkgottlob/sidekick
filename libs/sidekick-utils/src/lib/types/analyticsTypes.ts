export enum EventType {
  INSTALL_SIDEKICK = "installSidekick",
  LOGIN = "logIn",
  OPEN_APP_STORE = "openAppStore",
  OPEN_SETTINGS = "openSettings",
  OPEN_APPS = "openApps",
  OPEN_TEST_APPS = "openTestApps",
  INSTALL_APP = "installApp"
}

export enum EventScreen {
  MAIN = "mainScreen",
  LOGIN = "logIn",
  TEST_APPS = "testApps",
  EXPLORE_APPS = "exploreApps"
}

export enum EventUserRole {
  CLINICIAN = "clinician",
  DEVELOPER = "developer"
}

export type EventMetadata = { [key: string]: unknown };

export type AnalyticsEvent = {
  event_id: string;
  platform: string;
  application: string;
  app_version: string;
  user_role: EventUserRole;
  user_id?: string;
  screen_name: string;
  event_name: EventType;
  timestamp: number;
  properties?: {
    device_id: string;
    metadata?: EventMetadata;
  };
};
