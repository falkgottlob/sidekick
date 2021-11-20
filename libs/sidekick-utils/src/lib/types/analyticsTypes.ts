import { UserRole } from "./openChannelTypes";

export enum EventType {
  INSTALL_SIDEKICK = "installSidekick",
  LOGIN = "logIn",
  OPEN_APP_STORE = "openAppStore",
  OPEN_SETTINGS = "openSettings",
  OPEN_APPS = "openApps",
  OPEN_TEST_APPS = "openTestApps",
  INSTALL_APP = "installApp",
  ACCEPTED_TERMS = "acceptedLegalTerms",
  OPEN_LEGAL_LINK = "openLegalTermsLink"
}

export enum EventScreen {
  MAIN = "mainScreen",
  LOGIN = "logIn",
  TEST_APPS = "testApps",
  EXPLORE_APPS = "exploreApps"
}

export type EventMetadata = { [key: string]: unknown };

export interface AnalyticsEvent {
  event_id: string;
  platform: string;
  application: string;
  app_version: string;
  user_role: UserRole;
  user_id?: string;
  screen_name: string;
  event_name: EventType;
  timestamp: number;
  properties?: {
    device_id: string;
    metadata?: EventMetadata;
  };
}
