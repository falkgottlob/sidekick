import { OPEN_CHANNEL_API, OPEN_CHANNEL_ORIGIN } from "@commure/sidekick-utils";
import { session } from "electron";

import { APP_STORE_URL } from "../utils";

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
      const responseHeaders = details.responseHeaders ?? {};
      responseHeaders["access-control-allow-origin"] = [APP_STORE_URL];
      callback({ responseHeaders });
    }
  );
};
