import { Config } from "@remotion/cli/config";

Config.setVideoImageFormat("jpeg");
// Dùng Chromium có sẵn trong máy thay vì tải về
Config.setBrowserExecutable(
  process.env.REMOTION_BROWSER ??
    "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell",
);
