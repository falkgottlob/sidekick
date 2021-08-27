import OS from "os";
import { v4 as uuidv4 } from "uuid";

import {
  AnalyticsEvent,
  EventMetadata,
  EventType,
  EventUserRole,
  StoreKey
} from "@sidekick/sidekick-utils";
import { StoreManager } from "./store-manager";
import { App } from "../app";

export class EventManager {
  static track(
    event: EventType,
    screenName = "mainScreen",
    metadata?: EventMetadata
  ) {
    if (!App.isDevelopmentMode()) {
      const platform = OS.platform();
      const timestamp = Date.now();
      const eventID = `${uuidv4()}-${Date.now()}`;
      const deviceID = StoreManager.getElectronStoreValue(
        StoreKey.UNIQUE_DEVICE_ID
      ) as string;
      const userID = StoreManager.getElectronStoreValue(
        `${StoreKey.OPEN_CHANNEL_CREDENTIALS}.${StoreKey.USER_ID}` as StoreKey
      ) as string;
      // TODO: Hardcoded until we implement user roles inside the app
      const userRole = EventUserRole.CLINICIAN;

      const eventObject = buildEventObject(
        event,
        eventID,
        platform,
        screenName,
        deviceID,
        timestamp,
        userRole,
        userID,
        metadata
      );

      // TODO: Replace log with SumoLogic event reporting
      console.log(`Event: ${event}`, eventObject);
    }
  }
}

const buildEventObject = (
  event: EventType,
  eventID: string,
  platform: string,
  screenName: string,
  deviceID: string,
  timestamp: number,
  userRole: EventUserRole,
  userID: string,
  metadata?: EventMetadata
): AnalyticsEvent => {
  return {
    event_id: eventID,
    platform,
    application: "Sidekick",
    app_version: process.env.npm_package_version ?? "1.0.0",
    user_role: userRole,
    user_id: userID,
    screen_name: screenName,
    event_name: event,
    timestamp,
    properties: {
      device_id: deviceID,
      ...metadata
    }
  };
};
