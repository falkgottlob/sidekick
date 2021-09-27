import { app, Menu } from "electron";
import { MenuItemConstructorOptions } from "electron/main";

const createTemplate: (isDevMode: boolean) => MenuItemConstructorOptions[] =
  isDevMode => {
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
        submenu: [{ role: "reload" }, { role: "forceReload" }]
      },
      {
        label: "Window",
        submenu: [{ role: "front" }]
      }
    ];

    if (isDevMode && Array.isArray(template[2].submenu)) {
      template[2].submenu.push({ role: "toggleDevTools" });
    }

    return template;
  };

export const initializeMenu = (isDevMode: boolean) => {
  Menu.setApplicationMenu(Menu.buildFromTemplate(createTemplate(isDevMode)));
};
