// @ts-expect-error
import * as pty from "profoundjs-node-pty";

import { App } from "../app";

class TerminalManager {
  private readonly shell = App.isWindowsPlatform() ? "powershell.exe" : "bash";
  private currentTerminalProcess: pty.IPty;

  startNewPtyProcess(
    args?: string | string[],
    options?: Record<string, unknown>
  ) {
    const initArgs =
      App.isWindowsPlatform() || App.isDevelopmentMode() ? [] : ["-l"];
    this.currentTerminalProcess = pty.spawn(this.shell, initArgs, options);
    const [commands] = [Array.isArray(args) ? args.join(" ") : args].map(
      args => `${args}\r`
    );
    this.currentTerminalProcess.write(commands);
    return this.currentTerminalProcess.pid;
  }

  onData(onDataCallback: (data: string) => void) {
    this.currentTerminalProcess.onData(onDataCallback);
  }

  killProcess(): boolean {
    if (this.currentTerminalProcess) {
      this.currentTerminalProcess.kill();
      this.currentTerminalProcess = undefined;
      return true;
    }
    return false;
  }
}

export const terminalManager = new TerminalManager();
