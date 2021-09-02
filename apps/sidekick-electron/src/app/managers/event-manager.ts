import OS from "os";
import { v4 as uuidv4 } from "uuid";
import fetch from "node-fetch";

import {
  AnalyticsEvent,
  EventMetadata,
  EventType,
  EventUserRole,
  StoreKey
} from "@sidekick/sidekick-utils";
import { StoreManager } from "./store-manager";
import { App } from "../app";
import { environment } from "../../environments/environment";

export class EventManager {
  constructor() {
    if (environment.sumoLogUrl !== "") {
      process.env.SUMO_LOG_ENDPOINT = environment.sumoLogUrl;
    }
  }

  static async sendSumoEvent(eventObject: AnalyticsEvent) {
    if (!process.env.SUMO_LOG_ENDPOINT) {
      throw new Error("missing sumo endpoint url");
    }
    try {
      await fetch(process.env.SUMO_LOG_ENDPOINT, {
        method: "POST",
        body: JSON.stringify(eventObject)
      });
    } catch (e) {
      console.error(e);
    }
  }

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
