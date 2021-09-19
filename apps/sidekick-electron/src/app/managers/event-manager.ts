import OS from "os";

import {
  AnalyticsEvent,
  EventMetadata,
  EventType,
  UserRole,
  StoreKey,
  EventScreen
} from "@commure/sidekick-utils";
import fetch from "node-fetch";
import { v4 as uuidv4 } from "uuid";


import { environment } from "../../environments/environment";
import { App } from "../app";
import { StoreManager } from "./store-manager";

export class EventManager {
  static async sendSumoEvent(eventObject: AnalyticsEvent) {
    try {
      await fetch(environment.sumoLogUrl, {
        method: "POST",
        body: JSON.stringify(eventObject)
      });
    } catch (e) {
      console.error(e);
    }
  }

  static track(
    event: EventType,
    screenName = EventScreen.MAIN,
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
      const userRole = UserRole.CLINICIAN;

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

      this.sendSumoEvent(eventObject).catch(e => console.error(e));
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
  userRole: UserRole,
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
