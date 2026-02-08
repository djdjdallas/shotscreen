import { v4 as uuidv4 } from "uuid";
import { DEFAULT_LAYER_PROPS } from "./constants";

export function createLayer(type, props = {}) {
  return {
    id: uuidv4(),
    type,
    name: props.name || getDefaultName(type),
    ...DEFAULT_LAYER_PROPS,
    ...props,
    createdAt: Date.now(),
  };
}

function getDefaultName(type) {
  switch (type) {
    case "text":
      return "Text";
    case "device":
      return "Device Frame";
    case "image":
      return "Image";
    case "background":
      return "Background";
    default:
      return "Layer";
  }
}

export function createBackgroundLayer(canvasWidth, canvasHeight) {
  return createLayer("background", {
    name: "Background",
    x: 0,
    y: 0,
    width: canvasWidth,
    height: canvasHeight,
    fill: "#ffffff",
    gradientColors: null,
    backgroundImage: null,
    locked: false,
  });
}

export function createTextLayer(canvasWidth, canvasHeight) {
  return createLayer("text", {
    name: "Text",
    text: "Your headline here",
    fontFamily: "Inter",
    fontSize: 64,
    fontStyle: "bold",
    fill: "#171717",
    align: "center",
    x: canvasWidth / 2 - 200,
    y: canvasHeight * 0.1,
    width: 400,
  });
}

export function createDeviceLayer(frame, x, y) {
  return createLayer("device", {
    name: frame.name,
    frameId: frame.id,
    frameSrc: frame.src,
    frameWidth: frame.width,
    frameHeight: frame.height,
    screenshotSlot: frame.screenshotSlot,
    screenshotSrc: null,
    x,
    y,
    width: frame.width,
    height: frame.height,
  });
}

export function createImageLayer(src, name, width, height) {
  return createLayer("image", {
    name: name || "Image",
    src,
    width,
    height,
  });
}

export function getScaleToFit(canvasWidth, canvasHeight, viewportWidth, viewportHeight, padding = 60) {
  const availableWidth = viewportWidth - padding * 2;
  const availableHeight = viewportHeight - padding * 2;
  const scaleX = availableWidth / canvasWidth;
  const scaleY = availableHeight / canvasHeight;
  return Math.min(scaleX, scaleY, 1);
}
