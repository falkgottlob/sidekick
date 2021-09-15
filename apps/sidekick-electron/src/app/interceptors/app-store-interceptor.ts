import { session } from "electron";
import { OPEN_CHANNEL_API, OPEN_CHANNEL_ORIGIN } from "@commure/sidekick-utils";

const urlsToIntercept = {
  urls: [`${OPEN_CHANNEL_API}/*`]
};

export const appStoreInterceptor = () => {
  session.defaultSession.webRequest.onBeforeSendHeaders(
    urlsToIntercept,
    (details, callback) => {
      details.requestHeaders.Origin = OPEN_CHANNEL_ORIGIN;
      details.requestHeaders.Referer = `${OPEN_CHANNEL_ORIGIN}/`;
      callback({ requestHeaders: details.requestHeaders });
    }
  );

  session.defaultSession.webRequest.onHeadersReceived(
    urlsToIntercept,
    (details, callback) => {
      details.responseHeaders["access-control-allow-origin"] = [
        "http://localhost:4201"
      ];
      callback({ responseHeaders: details.responseHeaders });
    }
  );
};
