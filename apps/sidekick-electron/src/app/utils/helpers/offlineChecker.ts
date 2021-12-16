import {
  GET_APPS_ENDPOINT,
  OPEN_CHANNEL_SITE,
  StoreKey
} from "@commure/sidekick-utils";
import AbortController from "abort-controller";
import fetch from "node-fetch";

import { storeManager } from "../../managers/storeManager";

const getIsOffline = () => storeManager.get(StoreKey.IS_OFFLINE);
const setIsOffline = (offline: boolean) =>
  storeManager.set(StoreKey.IS_OFFLINE, offline);

// If we're able to successfully ping OpenChannel, we can assume that the
// user is online. If not, then it's possible the user is still online,
// but as OpenChannel can't be reached, Sidekick wouldn't be accessible
// anyways
// Returns true if OpenChannel is reachable, false if not
const pingOpenChannel = async () => {
  // Abort the request if it hasn't succeeded in 15 seconds
  const controller = new AbortController();
  const timeout = setTimeout(() => {
    controller.abort();
  }, 1000 * 15);

  try {
    // The apps endpoint is accessible without CSRF headers or authentication
    // So it's perfect for checking reachability to OpenChannel
    const response = await fetch(GET_APPS_ENDPOINT, {
      headers: {
        Origin: OPEN_CHANNEL_SITE,
        "Content-Type": "application/json"
      },
      signal: controller.signal
    });

    await response.json();

    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
};

// True whenever an offline check is currently ongoing
// Used to prevent multiple offline checks from being triggered
// at the same time
let currentlyCheckingMutex = false;

export const checkOfflineStatus = async () => {
  if (currentlyCheckingMutex) return;
  currentlyCheckingMutex = true;
  try {
    const online = await pingOpenChannel();

    if (!online && !getIsOffline())
      console.info("Sidekick entering offline mode!");

    setIsOffline(!online);
  } finally {
    currentlyCheckingMutex = false;
  }
};
