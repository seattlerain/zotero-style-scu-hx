import { BasicTool } from "zotero-plugin-toolkit/dist/basic";
import Addon from "./addon";
import { config } from "../package.json";
import { delay as compatDelay, defer as compatDefer, coroutine as compatCoroutine } from "./modules/zCompat";

const basicTool = new BasicTool();

// Zotero 8+ 移除了 Zotero.Promise；注入 polyfill 以兼容依赖库中的旧调用
{
  const Z = basicTool.getGlobal("Zotero");
  if (Z && !Z.Promise) {
    Z.Promise = {
      delay: compatDelay,
      defer: compatDefer,
      coroutine: compatCoroutine,
    } as any;
  }
}

if (!basicTool.getGlobal("Zotero")[config.addonInstance]) {
  // Set global variables
  _globalThis.Zotero = basicTool.getGlobal("Zotero");
  _globalThis.ZoteroPane = basicTool.getGlobal("ZoteroPane");
  _globalThis.Zotero_Tabs = basicTool.getGlobal("Zotero_Tabs");
  _globalThis.window = basicTool.getGlobal("window");
  _globalThis.document = basicTool.getGlobal("document");
  _globalThis.addon = new Addon();
  _globalThis.ztoolkit = addon.data.ztoolkit;
  ztoolkit.basicOptions.log.prefix = `[${config.addonName}]`;
  ztoolkit.basicOptions.log.disableConsole = addon.data.env === "production";
  ztoolkit.UI.basicOptions.ui.enableElementJSONLog = false
    // addon.data.env === "development";
  ztoolkit.basicOptions.log.disableConsole = true;
  ztoolkit.UI.basicOptions.ui.enableElementJSONLog = false;
  Zotero.ZoteroStyle = addon;
  // Trigger addon hook for initialization
  addon.hooks.onStartup();
}