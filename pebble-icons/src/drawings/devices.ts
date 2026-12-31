/// Screens, devices and the hardware around them.

import { defineDrawing } from "../drawing.ts";
import { circle, line, moving, path, rect } from "../geometry.ts";

export const AppWindowIcon = /* @__PURE__ */ defineDrawing({
  name: "app-window",
  front: [
    rect(1.8, 3.2, 20.4, 17.6, 4.4),
  ],
  mark: [
    ...moving("bar", [
      rect(3.6, 8.6, 16.8, 1.9, 0.9),
    ]),
    ...moving("dot-1", [
      circle(6.2, 6.2, 1.1),
    ]),
    ...moving("dot-2", [
      circle(9.8, 6.2, 1.1),
    ]),
  ],
});

export const CameraIcon = /* @__PURE__ */ defineDrawing({
  name: "camera",
  back: [
    rect(7.4, 2.4, 9.2, 7, 2.4),
  ],
  front: [
    rect(1.6, 5.8, 20.8, 15.8, 4.6),
  ],
  hole: [
    ...moving("lens", [
      circle(12, 13.6, 4),
    ]),
  ],
});

export const ChipIcon = /* @__PURE__ */ defineDrawing({
  name: "chip",
  back: [
    line("M9 2v20M15 2v20M2 9h20M2 15h20", 2.2),
  ],
  front: [
    rect(5, 5, 14, 14, 3.6),
  ],
  mark: [
    rect(9.2, 9.2, 5.6, 5.6, 1.6),
  ],
});

export const CloudDownloadIcon = /* @__PURE__ */ defineDrawing({
  name: "cloud-download",
  back: [
    circle(16.6, 8.4, 5.2),
  ],
  front: [
    path("M12.56 21.4C10.99 21.4 9.41 21.4 7.84 21.4C6.27 21.4 4.6 21.47 3.2 20.63C0.8 19.2 0.53 15.09 2.23 13.03C3.01 12.08 4.23 11.95 5.05 11.07C5.81 10.26 5.96 9.14 6.55 8.22C7.77 6.33 9.87 5.59 12.05 5.6C13.97 5.61 15.91 6.17 17.17 7.69C17.8 8.45 18.04 9.42 18.78 10.09C19.73 10.95 20.99 10.99 21.82 12.05C23.68 14.42 23.35 19.2 20.53 20.71C18.25 21.92 15.06 21.4 12.56 21.4Z"),
  ],
  mark: [
    line("M12 10.4v7.4M8.6 14.6l3.4 3.4 3.4-3.4", 2.5),
  ],
});

export const DatabaseIcon = /* @__PURE__ */ defineDrawing({
  name: "database",
  front: [
    path("M12 1.6C14.27 1.6 18.3 1.85 19.8 3.95C20.57 5.03 20.4 6.39 20.4 7.64C20.4 9.09 20.4 10.55 20.4 12C20.4 13.45 20.4 14.91 20.4 16.36C20.4 17.61 20.57 18.97 19.8 20.05C18.3 22.14 14.27 22.4 12 22.4C9.73 22.4 5.7 22.14 4.2 20.05C3.43 18.97 3.6 17.61 3.6 16.36C3.6 14.91 3.6 13.45 3.6 12C3.6 10.55 3.6 9.09 3.6 7.64C3.6 6.39 3.43 5.03 4.2 3.95C5.7 1.85 9.73 1.6 12 1.6Z"),
  ],
  mark: [
    line("M4.6 9.2C6.4 11.8 17.6 11.8 19.4 9.2M4.6 15C6.4 17.6 17.6 17.6 19.4 15", 1.8),
  ],
});

export const DesktopAlertIcon = /* @__PURE__ */ defineDrawing({
  name: "desktop-alert",
  back: [
    rect(8.4, 15, 7.2, 6.6, 1.6),
    rect(6, 19.4, 12, 3, 1.5),
  ],
  front: [
    rect(1.6, 2.6, 20.8, 14.4, 4),
  ],
  badge: { sign: "M17.6 14.2v3M17.6 21h.01" },
});

export const DesktopIcon = /* @__PURE__ */ defineDrawing({
  name: "desktop",
  back: [
    rect(8.4, 15, 7.2, 6.6, 1.6),
    rect(6, 19.4, 12, 3, 1.5),
  ],
  front: [
    rect(1.6, 2.6, 20.8, 14.4, 4),
  ],
});

export const DevicesIcon = /* @__PURE__ */ defineDrawing({
  name: "devices",
  back: [
    rect(1.4, 2.6, 17, 13.6, 3.4),
  ],
  front: [
    rect(12.4, 8, 10.2, 14.4, 3.2),
  ],
  mark: [
    line("M16.4 18.8h2.2", 1.8),
  ],
});

export const FloppyIcon = /* @__PURE__ */ defineDrawing({
  name: "floppy",
  front: [
    path("M3.56 20.46C2.45 19.35 2.6 17.68 2.6 16.24C2.6 14.83 2.6 13.41 2.6 12C2.6 10.59 2.6 9.17 2.6 7.76C2.6 6.31 2.45 4.61 3.59 3.51C5.25 1.91 8.81 2.6 10.92 2.6C12.85 2.6 15.63 2.11 17.13 3.53C18.37 4.71 20.32 6.19 21.06 7.73C21.81 9.29 21.4 11.77 21.4 13.48C21.4 15.58 22.09 19.12 20.26 20.62C19.12 21.56 17.54 21.4 16.16 21.4C14.63 21.4 13.09 21.4 11.56 21.4C10.24 21.4 8.92 21.4 7.6 21.4C6.21 21.4 4.64 21.51 3.56 20.46Z"),
  ],
  mark: [
    ...moving("label", [
      rect(6.8, 2.6, 8.4, 5.8, 1.4),
    ]),
    ...moving("disk", [
      circle(12, 15, 3.2),
    ]),
  ],
});

export const KeyboardIcon = /* @__PURE__ */ defineDrawing({
  name: "keyboard",
  front: [
    rect(1.2, 4.4, 21.6, 15.2, 4),
  ],
  mark: [
    ...moving("key-1", [
      circle(5.4, 9.4, 1.35),
    ]),
    ...moving("key-2", [
      circle(9.8, 9.4, 1.35),
    ]),
    ...moving("key-3", [
      circle(14.2, 9.4, 1.35),
    ]),
    ...moving("key-4", [
      circle(18.6, 9.4, 1.35),
    ]),
    ...moving("space", [
      line("M7.8 15.2h8.4", 2.3),
    ]),
  ],
});

export const LaptopIcon = /* @__PURE__ */ defineDrawing({
  name: "laptop",
  back: [
    rect(0.8, 15.8, 22.4, 4.6, 2.3),
  ],
  front: [
    rect(3.8, 3.6, 16.4, 12.6, 3.2),
  ],
});

export const LaptopOffIcon = /* @__PURE__ */ defineDrawing({
  name: "laptop-off",
  back: [
    rect(0.8, 15.8, 22.4, 4.6, 2.3),
  ],
  front: [
    rect(3.8, 3.6, 16.4, 12.6, 3.2),
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M4.92 1.88l17.2 17.2M1.88 4.92l17.2 17.2", 1.5),
    ]),
  ],
});

export const MobileIcon = /* @__PURE__ */ defineDrawing({
  name: "mobile",
  front: [
    rect(5.6, 1.4, 12.8, 21.2, 4.2),
  ],
  mark: [
    line("M10.4 18.6h3.2", 2.1),
  ],
});

export const MovieIcon = /* @__PURE__ */ defineDrawing({
  name: "movie",
  back: [
    path("M11.92 7.59C10.25 8.05 8.57 8.5 6.9 8.95C6.07 9.17 4.94 9.69 4.08 9.55C2.22 9.26 1.95 6.29 3.69 5.62C6.65 4.47 10.01 3.93 13.09 3.11C14.26 2.8 15.43 2.49 16.6 2.18C17.38 1.98 18.32 1.57 19.11 1.83C20.35 2.24 21.17 4.6 19.84 5.4C19.09 5.85 17.97 5.96 17.13 6.19C15.39 6.66 13.66 7.13 11.92 7.59Z"),
  ],
  front: [
    rect(2.4, 8.8, 19.2, 13.2, 3.6),
  ],
  mark: [
    path("M12.84 16.88C12.18 17.21 10.94 18.15 10.23 17.71C9.47 17.24 9.49 13.47 10.28 13.06C11.05 12.66 14.62 14.48 14.69 15.33C14.75 16.21 13.48 16.56 12.84 16.88Z"),
  ],
});

export const MusicIcon = /* @__PURE__ */ defineDrawing({
  name: "music",
  front: [
    circle(6.2, 18, 3.8),
    circle(17.6, 15.8, 3.8),
    line("M8.8 18V5.4l11.4-2.6v13", 2.5),
  ],
});

export const PhotoIcon = /* @__PURE__ */ defineDrawing({
  name: "photo",
  front: [
    rect(2.2, 2.8, 19.6, 18.4, 4.6),
  ],
  mark: [
    ...moving("sun", [
      circle(8.2, 8.6, 2),
    ]),
    ...moving("hills", [
      path("M12.12 18.4C10.91 18.4 9.69 18.4 8.48 18.4C7.84 18.4 6.65 18.62 6.19 18.1C5.97 17.84 5.9 17.47 6.03 17.15C6.39 16.3 7.53 15.46 8.16 14.78C8.83 14.06 9.72 12.65 10.69 12.35C12.09 11.91 12.52 14.29 13.8 14.01C14.85 13.77 15.21 12.1 16.4 12.1C17.21 12.1 19.11 14.05 19.4 14.8C19.58 15.27 19.4 16.17 19.4 16.68C19.4 17.19 19.52 17.84 19.06 18.2C18.53 18.63 17.33 18.4 16.68 18.4C15.16 18.4 13.64 18.4 12.12 18.4Z"),
    ]),
  ],
});

export const PlugIcon = /* @__PURE__ */ defineDrawing({
  name: "plug",
  front: [
    path("M12 18.4C7.83 18.39 5.4 16.01 5.4 11.84C5.4 10.71 5.22 9.42 6.16 8.58C7.21 7.64 9.33 8 10.68 8C12.59 8 14.54 7.89 16.45 8C19.85 8.2 18.81 14.6 17.28 16.44C16 17.98 13.91 18.4 12 18.4Z"),
    rect(7.6, 1.4, 3, 9, 1.5),
    rect(13.4, 1.4, 3, 9, 1.5),
    rect(10.4, 16.8, 3.2, 6, 1.6),
  ],
});

export const ServerIcon = /* @__PURE__ */ defineDrawing({
  name: "server",
  front: [
    rect(2.2, 2.4, 19.6, 8.8, 3),
    rect(2.2, 12.8, 19.6, 8.8, 3),
  ],
  mark: [
    ...moving("light-1", [
      circle(6.8, 6.8, 1.5),
    ]),
    ...moving("light-2", [
      circle(6.8, 17.2, 1.5),
    ]),
  ],
});

export const TabletIcon = /* @__PURE__ */ defineDrawing({
  name: "tablet",
  front: [
    rect(3, 1.8, 18, 20.4, 4.2),
  ],
  mark: [
    line("M10 18.4h4", 2.1),
  ],
});

export const TerminalIcon = /* @__PURE__ */ defineDrawing({
  name: "terminal",
  front: [
    ...moving("window", [
      rect(1.8, 3.2, 20.4, 17.6, 4.4),
    ]),
  ],
  mark: [
    ...moving("prompt", [
      line("M6.2 8.4l3.6 3.6-3.6 3.6", 2.4),
    ]),
    ...moving("cursor", [
      line("M12.6 16h5", 2.4),
    ]),
  ],
});

// --- issue-2 icons ---
export const UnplugIcon = /* @__PURE__ */ defineDrawing({
  name: "unplug",
  front: [
    ...moving("socket", [
      path("M5.6 8.6V8C5.6 4.8 8.3 2.8 12 2.8S18.4 4.8 18.4 8V8.6Q18.4 10.2 16.8 10.2H7.4Q5.6 10.2 5.6 8.6Z", "rotate(45 12 12)"),
      line("M12 3.6V-1.2", 2.8, "rotate(45 12 12)"),
    ]),
    ...moving("plug", [
      path("M5.6 18.4V19C5.6 22.2 8.3 24.2 12 24.2S18.4 22.2 18.4 19V18.4Q18.4 16.8 16.8 16.8H7.4Q5.6 16.8 5.6 18.4Z", "rotate(45 12 12)"),
      line("M9.4 15.4V17.4", 2.8, "rotate(45 12 12)"),
      line("M14.6 15.4V17.4", 2.8, "rotate(45 12 12)"),
      line("M12 23.2V25.2", 2.8, "rotate(45 12 12)"),
    ]),
  ],
});

export const WebhookIcon = /* @__PURE__ */ defineDrawing({
  name: "webhook",
  front: [
    ...moving("node-top", [
      circle(12, 5.8, 3.6),
    ]),
    ...moving("node-left", [
      circle(5.2, 17.8, 3.6),
    ]),
    ...moving("node-right", [
      circle(18.8, 17.8, 3.6),
    ]),
    line("M9.68 9.89L7.52 13.71", 2.25),
    line("M14.32 9.89L16.48 13.71", 2.25),
    line("M9.9 17.8L14.1 17.8", 2.25),
  ],
});

export const DatabaseZapIcon = /* @__PURE__ */ defineDrawing({
  ...DatabaseIcon,
  name: "database-zap",
  badge: { sign: "M18.6 14.2l-2.4 3.6h3.2l-2.4 3.6" },
});

export const ListEndIcon = /* @__PURE__ */ defineDrawing({
  name: "list-end",
  front: [
    ...moving("out", [rect(2, 2.4, 12.4, 4.8, 2.4)]),
    rect(2, 9.6, 20, 4.8, 2.4),
    rect(2, 16.8, 20, 4.8, 2.4),
    ...moving("out-arrow", [line("M17.4 4.8h3.8M19.4 2.8l2 2-2 2", 2.2)]),
  ],
});

export const QueueIcon = /* @__PURE__ */ defineDrawing({
  name: "queue",
  front: [
    rect(9.8, 2.4, 12.2, 4.8, 2.4),
    rect(9.8, 9.6, 12.2, 4.8, 2.4),
    rect(9.8, 16.8, 12.2, 4.8, 2.4),
    ...moving("order", [line("M4.4 3v17.4M1.8 17.8l2.6 2.6 2.6-2.6", 2.2)]),
  ],
});

export const RunnerIcon = /* @__PURE__ */ defineDrawing({
  name: "runner",
  back: [
    line("M9 2v20M15 2v20M2 9h20M2 15h20", 2.2),
  ],
  front: [
    rect(5, 5, 14, 14, 3.6),
  ],
  mark: [
    path("M10 8.6Q10 7.9 10.6 8.3L15.4 11.4Q16 12 15.4 12.6L10.6 15.7Q10 16.1 10 15.4Z"),
  ],
});

export const VolumeIcon = /* @__PURE__ */ defineDrawing({
  name: "volume",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
  ],
});

export const VolumeLowIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-low",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
    ...moving("arc-1", [
      line("M16.2 9a4.4 4.4 0 0 1 0 6", 2.5),
    ]),
  ],
});

export const VolumeHighIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-high",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
    ...moving("arc-1", [
      line("M16.2 9a4.4 4.4 0 0 1 0 6", 2.5),
    ]),
    ...moving("arc-2", [
      line("M19.6 5.8a9.2 9.2 0 0 1 0 12.4", 2.5),
    ]),
  ],
});

export const VolumeXIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-x",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
    ...moving("cross", [
      line("M16.6 9.4l5.2 5.2M21.8 9.4l-5.2 5.2", 2.8),
    ]),
  ],
});

export const VolumeOffIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-off",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
    ...moving("arc-1", [
      line("M16.2 9a4.4 4.4 0 0 1 0 6", 2.5),
    ]),
    ...moving("arc-2", [
      line("M19.6 5.8a9.2 9.2 0 0 1 0 12.4", 2.5),
    ]),
    ...moving("strike", [
      line("M3.4 3.4l17.2 17.2", 2.8),
    ]),
  ],
  hole: [
    ...moving("strike", [
      line("M4.92 1.88l17.2 17.2M1.88 4.92l17.2 17.2", 1.5),
    ]),
  ],
});

export const VolumePlusIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-plus",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
  ],
  badge: { sign: "M17.6 14.4v6.4M14.4 17.6h6.4" },
});

export const VolumeMinusIcon = /* @__PURE__ */ defineDrawing({
  name: "volume-minus",
  front: [
    path("M1.8 9.6Q1.8 7.8 3.6 7.8H6L10.6 3.6Q13 1.6 13 4.8V19.2Q13 22.4 10.6 20.4L6 16.2H3.6Q1.8 16.2 1.8 14.4Z"),
  ],
  badge: { sign: "M14.4 17.6h6.4" },
});
