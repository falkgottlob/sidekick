export const openWindow = (url: string) => {
  window.electron.openDocumentLink(url);
};
