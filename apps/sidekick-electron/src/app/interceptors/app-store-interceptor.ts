import { session } from "electron";
import { OPENCHANNEL_API, OPENCHANNEL_ORIGIN } from "@sidekick/sidekick-utils";

const urlsToIntercept = {
  urls: [`${OPENCHANNEL_API}/*`]
};

export const appStoreInterceptor = () => {
  session.defaultSession.webRequest.onBeforeSendHeaders(
    urlsToIntercept,
    (details, callback) => {
      details.requestHeaders.Origin = OPENCHANNEL_ORIGIN;
      details.requestHeaders.Referer = `${OPENCHANNEL_ORIGIN}/`;
      callback({ requestHeaders: details.requestHeaders });
    }
  );
};
