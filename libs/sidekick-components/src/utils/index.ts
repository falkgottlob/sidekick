export const hasShadowDom = (el: HTMLElement) =>
  !!el.shadowRoot && !!(el as any).attachShadow;

export const randomId = () => Math.random().toString(36).substr(2, 9);
