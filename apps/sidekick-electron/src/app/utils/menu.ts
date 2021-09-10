import { app, Menu } from "electron";
import { MenuItemConstructorOptions } from "electron/main";

const template: MenuItemConstructorOptions[] = [
  {
    label: app.getName(),
    submenu: [{ role: "about" }, { type: "separator" }, { role: "quit" }]
  },
  {
    label: "Edit",
    submenu: [
      { role: "undo" },
      { role: "redo" },
      { type: "separator" },
      { role: "cut" },
      { role: "copy" },
      { role: "paste" }
    ]
  },
  {
    label: "View",
    submenu: [
      { role: "reload" },
      { role: "forceReload" },
      { role: "toggleDevTools" }
    ]
  },
  {
    label: "Window",
    submenu: [{ role: "front" }]
  }
];

export const initializeMenu = () => {
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
};
