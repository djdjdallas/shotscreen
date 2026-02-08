export const EXPORT_DIMENSIONS = {
  appStore6_7: { width: 1290, height: 2796, label: "App Store 6.7\"", platform: "ios" },
  appStore5_5: { width: 1242, height: 2208, label: "App Store 5.5\"", platform: "ios" },
  googlePlay: { width: 1080, height: 1920, label: "Google Play", platform: "android" },
};

export const DEVICE_FRAMES = [
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    src: "/frames/iphone-16-pro.svg",
    width: 873,
    height: 1782,
    screenshotSlot: { x: 26, y: 26, width: 821, height: 1730 },
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    src: "/frames/iphone-16.svg",
    width: 873,
    height: 1782,
    screenshotSlot: { x: 26, y: 26, width: 821, height: 1730 },
  },
  {
    id: "pixel-9",
    name: "Pixel 9",
    src: "/frames/pixel-9.svg",
    width: 873,
    height: 1782,
    screenshotSlot: { x: 30, y: 30, width: 813, height: 1722 },
  },
  {
    id: "ipad-pro-13",
    name: "iPad Pro 13\"",
    src: "/frames/ipad-pro-13.svg",
    width: 1366,
    height: 1024,
    screenshotSlot: { x: 40, y: 40, width: 1286, height: 944 },
  },
];

export const FONTS = [
  "Inter",
  "DM Sans",
  "Space Grotesk",
  "Playfair Display",
  "Poppins",
  "Roboto",
];

export const GRADIENT_PRESETS = [
  { id: "sunset", name: "Sunset", colors: ["#f97316", "#ec4899"] },
  { id: "ocean", name: "Ocean", colors: ["#06b6d4", "#3b82f6"] },
  { id: "forest", name: "Forest", colors: ["#22c55e", "#14b8a6"] },
  { id: "lavender", name: "Lavender", colors: ["#8b5cf6", "#ec4899"] },
  { id: "midnight", name: "Midnight", colors: ["#1e3a5f", "#0f172a"] },
  { id: "peach", name: "Peach", colors: ["#fb923c", "#f43f5e"] },
  { id: "arctic", name: "Arctic", colors: ["#e0f2fe", "#bfdbfe"] },
  { id: "slate", name: "Slate", colors: ["#475569", "#1e293b"] },
  { id: "rose", name: "Rose", colors: ["#fda4af", "#f472b6"] },
  { id: "emerald", name: "Emerald", colors: ["#34d399", "#059669"] },
];

export const DEFAULT_LAYER_PROPS = {
  x: 0,
  y: 0,
  rotation: 0,
  scaleX: 1,
  scaleY: 1,
  visible: true,
  locked: false,
  opacity: 1,
};
