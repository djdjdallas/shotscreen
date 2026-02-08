import { EXPORT_DIMENSIONS } from "./constants";

export async function exportCanvas(stageRef, dimensionKey, index = 1) {
  const dimensions = EXPORT_DIMENSIONS[dimensionKey];
  if (!dimensions || !stageRef.current) return;

  const stage = stageRef.current;

  const pixelRatio = dimensions.width / stage.width();

  const dataURL = stage.toDataURL({
    pixelRatio,
    mimeType: "image/png",
  });

  const link = document.createElement("a");
  link.download = `screenshot-${dimensionKey}-${index}.png`;
  link.href = dataURL;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function getExportPreview(stageRef) {
  if (!stageRef.current) return null;
  return stageRef.current.toDataURL({ pixelRatio: 0.25 });
}
