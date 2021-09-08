export const hasShadowDom = (el: HTMLElement) =>
  !!el.shadowRoot && !!(el as any).attachShadow;
