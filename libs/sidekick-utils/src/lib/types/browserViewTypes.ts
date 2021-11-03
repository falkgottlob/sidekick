export type CreateBrowserViewOptions = {
  // Determines which preload script (if any) should be used
  // as well as the BrowserView's dimensions
  type: "app" | "auth";

  // The initial URL to load
  url: string;

  // Enable developer tools?
  devTools?: boolean;
};
