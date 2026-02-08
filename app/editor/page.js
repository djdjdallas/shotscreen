"use client";

import { useReducer, useRef, useState, useEffect, useCallback, useMemo } from "react";
import dynamic from "next/dynamic";
import { v4 as uuidv4 } from "uuid";
import { layerReducer, initialState } from "@/lib/layer-reducer";
import { EXPORT_DIMENSIONS, FONTS } from "@/lib/constants";
import {
  createBackgroundLayer,
  createTextLayer,
  createDeviceLayer,
  createImageLayer,
  getScaleToFit,
} from "@/lib/canvas-utils";
import { saveProject, loadProject } from "@/lib/storage";
import Toolbar from "@/components/editor/Toolbar";
import AssetsSidebar from "@/components/editor/AssetsSidebar";
import LayersPanel from "@/components/editor/LayersPanel";
import PropertiesPanel from "@/components/editor/PropertiesPanel";
import ExportModal from "@/components/editor/ExportModal";

const Canvas = dynamic(() => import("@/components/editor/Canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex-1 flex items-center justify-center bg-neutral-100">
      <div className="text-sm text-muted-foreground">Loading canvas...</div>
    </div>
  ),
});

function loadGoogleFonts(fonts) {
  const families = fonts.map((f) => f.replace(/ /g, "+")).join("&family=");
  const linkId = "google-fonts-link";
  let link = document.getElementById(linkId);
  if (!link) {
    link = document.createElement("link");
    link.id = linkId;
    link.rel = "stylesheet";
    document.head.appendChild(link);
  }
  link.href = `https://fonts.googleapis.com/css2?${fonts
    .map((f) => `family=${f.replace(/ /g, "+")}:wght@400;700`)
    .join("&")}&display=swap`;
}

export default function EditorPage() {
  const [state, dispatch] = useReducer(layerReducer, initialState);
  const [selectedDimension, setSelectedDimension] = useState("appStore6_7");
  const [exportModalOpen, setExportModalOpen] = useState(false);
  const [imageCache, setImageCache] = useState({});
  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [initialized, setInitialized] = useState(false);

  const stageRef = useRef(null);
  const containerRef = useRef(null);

  const dims = EXPORT_DIMENSIONS[selectedDimension];
  const canvasWidth = dims.width;
  const canvasHeight = dims.height;

  const scale = useMemo(
    () => getScaleToFit(canvasWidth, canvasHeight, stageSize.width, stageSize.height),
    [canvasWidth, canvasHeight, stageSize.width, stageSize.height]
  );

  const offsetX = (stageSize.width - canvasWidth * scale) / 2;
  const offsetY = (stageSize.height - canvasHeight * scale) / 2;

  // Load Google Fonts
  useEffect(() => {
    loadGoogleFonts(FONTS);
  }, []);

  // Initialize layers
  useEffect(() => {
    if (initialized) return;
    const saved = loadProject();
    if (saved && saved.layers && saved.layers.length > 0) {
      dispatch({ type: "INIT_LAYERS", payload: saved.layers });
      if (saved.selectedDimension) {
        setSelectedDimension(saved.selectedDimension);
      }
    } else {
      const bg = createBackgroundLayer(canvasWidth, canvasHeight);
      dispatch({ type: "INIT_LAYERS", payload: [bg] });
    }
    setInitialized(true);
  }, [initialized, canvasWidth, canvasHeight]);

  // Auto-save
  useEffect(() => {
    if (!initialized) return;
    const timer = setTimeout(() => {
      saveProject({
        layers: state.layers,
        selectedDimension,
        createdAt: new Date().toISOString(),
      });
    }, 500);
    return () => clearTimeout(timer);
  }, [state.layers, selectedDimension, initialized]);

  // Resize handler
  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        setStageSize({
          width: containerRef.current.offsetWidth,
          height: containerRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Image loader
  const loadImage = useCallback((src) => {
    if (!src) return;
    setImageCache((prev) => {
      if (prev[src]) return prev;
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        setImageCache((p) => ({ ...p, [src]: img }));
      };
      img.src = src;
      return { ...prev, [src]: null };
    });
  }, []);

  // Load images from layers
  useEffect(() => {
    state.layers.forEach((layer) => {
      if (layer.type === "device") {
        loadImage(layer.frameSrc);
        if (layer.screenshotSrc) loadImage(layer.screenshotSrc);
      }
      if (layer.type === "image") loadImage(layer.src);
      if (layer.type === "background" && layer.backgroundImage) {
        loadImage(layer.backgroundImage);
      }
    });
  }, [state.layers, loadImage]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA" || e.target.tagName === "SELECT") return;

      if ((e.ctrlKey || e.metaKey) && e.key === "z" && !e.shiftKey) {
        e.preventDefault();
        dispatch({ type: "UNDO" });
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "z" && e.shiftKey) {
        e.preventDefault();
        dispatch({ type: "REDO" });
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        dispatch({ type: "REDO" });
      }
      if (e.key === "Delete" || e.key === "Backspace") {
        if (state.selectedLayerId) {
          const layer = state.layers.find((l) => l.id === state.selectedLayerId);
          if (layer && layer.type !== "background") {
            dispatch({ type: "REMOVE_LAYER", payload: state.selectedLayerId });
          }
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "d") {
        e.preventDefault();
        if (state.selectedLayerId) {
          dispatch({
            type: "DUPLICATE_LAYER",
            payload: { sourceId: state.selectedLayerId, newId: uuidv4() },
          });
        }
      }
      // Arrow key nudging
      const nudge = e.shiftKey ? 10 : 1;
      if (state.selectedLayerId && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        const layer = state.layers.find((l) => l.id === state.selectedLayerId);
        if (layer && !layer.locked) {
          const update = {};
          if (e.key === "ArrowUp") update.y = layer.y - nudge;
          if (e.key === "ArrowDown") update.y = layer.y + nudge;
          if (e.key === "ArrowLeft") update.x = layer.x - nudge;
          if (e.key === "ArrowRight") update.x = layer.x + nudge;
          dispatch({
            type: "UPDATE_LAYER",
            payload: { id: state.selectedLayerId, props: update },
          });
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [state.selectedLayerId, state.layers]);

  const handleAddDevice = useCallback(
    (frame) => {
      const x = canvasWidth / 2 - frame.width / 4;
      const y = canvasHeight / 2 - frame.height / 4;
      const layer = createDeviceLayer(frame, x, y);
      layer.scaleX = 0.5;
      layer.scaleY = 0.5;
      dispatch({ type: "ADD_LAYER", payload: layer });
    },
    [canvasWidth, canvasHeight]
  );

  const handleAddText = useCallback(() => {
    const layer = createTextLayer(canvasWidth, canvasHeight);
    dispatch({ type: "ADD_LAYER", payload: layer });
  }, [canvasWidth, canvasHeight]);

  const handleAddImage = useCallback(() => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new window.Image();
        img.onload = () => {
          const maxDim = Math.min(canvasWidth, canvasHeight) * 0.5;
          let w = img.width;
          let h = img.height;
          if (w > maxDim || h > maxDim) {
            const ratio = Math.min(maxDim / w, maxDim / h);
            w *= ratio;
            h *= ratio;
          }
          const layer = createImageLayer(
            ev.target.result,
            file.name,
            w,
            h
          );
          layer.x = canvasWidth / 2 - w / 2;
          layer.y = canvasHeight / 2 - h / 2;
          dispatch({ type: "ADD_LAYER", payload: layer });
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    };
    input.click();
  }, [canvasWidth, canvasHeight]);

  const handleUpdateLayer = useCallback((id, props) => {
    dispatch({ type: "UPDATE_LAYER", payload: { id, props } });
  }, []);

  const handleUpdateLayerNoHistory = useCallback((id, props) => {
    dispatch({ type: "UPDATE_LAYER_NO_HISTORY", payload: { id, props } });
  }, []);

  const handleExport = useCallback(() => {
    if (!stageRef.current) return;
    const dim = EXPORT_DIMENSIONS[selectedDimension];
    const stage = stageRef.current;

    // Find the layer with the artboard content (index 1 = content layer)
    const contentLayer = stage.children[1];
    if (!contentLayer) return;

    // Temporarily remove transformer
    const transformer = contentLayer.findOne("Transformer");
    if (transformer) transformer.visible(false);

    // Export at actual dimensions
    const oldX = contentLayer.x();
    const oldY = contentLayer.y();
    const oldScaleX = contentLayer.scaleX();
    const oldScaleY = contentLayer.scaleY();

    contentLayer.x(0);
    contentLayer.y(0);
    contentLayer.scaleX(1);
    contentLayer.scaleY(1);

    const dataURL = contentLayer.toDataURL({
      x: 0,
      y: 0,
      width: canvasWidth,
      height: canvasHeight,
      pixelRatio: dim.width / canvasWidth,
      mimeType: "image/png",
    });

    // Restore
    contentLayer.x(oldX);
    contentLayer.y(oldY);
    contentLayer.scaleX(oldScaleX);
    contentLayer.scaleY(oldScaleY);
    if (transformer) transformer.visible(true);
    stage.batchDraw();

    const link = document.createElement("a");
    link.download = `screenshot-${selectedDimension}-${Date.now()}.png`;
    link.href = dataURL;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setExportModalOpen(false);
  }, [selectedDimension, canvasWidth, canvasHeight]);

  const handleDuplicate = useCallback(() => {
    // Save current state as a new copy
    const projectData = {
      layers: JSON.parse(JSON.stringify(state.layers)),
      selectedDimension,
      createdAt: new Date().toISOString(),
    };
    // Reset layer IDs
    projectData.layers.forEach((l) => (l.id = uuidv4()));
    saveProject(projectData);
    setExportModalOpen(false);
  }, [state.layers, selectedDimension]);

  const handleDimensionChange = useCallback(
    (dim) => {
      setSelectedDimension(dim);
      const d = EXPORT_DIMENSIONS[dim];
      // Update background layer size
      const bg = state.layers.find((l) => l.type === "background");
      if (bg) {
        dispatch({
          type: "UPDATE_LAYER",
          payload: {
            id: bg.id,
            props: { width: d.width, height: d.height },
          },
        });
      }
    },
    [state.layers]
  );

  const selectedLayer = state.layers.find(
    (l) => l.id === state.selectedLayerId
  );
  const backgroundLayer = state.layers.find((l) => l.type === "background");
  const canUndo = state.historyIndex > 0;
  const canRedo = state.historyIndex < state.history.length - 1;

  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <Toolbar
        selectedDimension={selectedDimension}
        onDimensionChange={handleDimensionChange}
        onUndo={() => dispatch({ type: "UNDO" })}
        onRedo={() => dispatch({ type: "REDO" })}
        canUndo={canUndo}
        canRedo={canRedo}
        onExport={() => setExportModalOpen(true)}
      />
      <div className="flex flex-1 overflow-hidden">
        <AssetsSidebar
          onAddDevice={handleAddDevice}
          onAddText={handleAddText}
          onAddImage={handleAddImage}
          backgroundLayer={backgroundLayer}
          onUpdateLayer={handleUpdateLayer}
        />
        <Canvas
          layers={state.layers}
          selectedLayerId={state.selectedLayerId}
          canvasWidth={canvasWidth}
          canvasHeight={canvasHeight}
          scale={scale}
          stageRef={stageRef}
          onSelectLayer={(id) => dispatch({ type: "SELECT_LAYER", payload: id })}
          onUpdateLayer={handleUpdateLayer}
          onUpdateLayerNoHistory={handleUpdateLayerNoHistory}
          containerRef={containerRef}
          stageSize={stageSize}
          offsetX={offsetX}
          offsetY={offsetY}
          imageCache={imageCache}
        />
        <div className="w-[280px] bg-neutral-900 border-l border-neutral-800 flex flex-col overflow-hidden shrink-0">
          <div className="flex-1 overflow-y-auto">
            <LayersPanel
              layers={state.layers}
              selectedLayerId={state.selectedLayerId}
              onSelectLayer={(id) =>
                dispatch({ type: "SELECT_LAYER", payload: id })
              }
              onUpdateLayer={handleUpdateLayer}
              onRemoveLayer={(id) =>
                dispatch({ type: "REMOVE_LAYER", payload: id })
              }
              onReorderLayers={(from, to) =>
                dispatch({
                  type: "REORDER_LAYERS",
                  payload: { fromIndex: from, toIndex: to },
                })
              }
            />
          </div>
          <div className="border-t border-neutral-800 max-h-[50%] overflow-y-auto">
            <PropertiesPanel
              layer={selectedLayer}
              onUpdateLayer={handleUpdateLayer}
            />
          </div>
        </div>
      </div>
      <ExportModal
        open={exportModalOpen}
        onOpenChange={setExportModalOpen}
        selectedDimension={selectedDimension}
        onDimensionChange={setSelectedDimension}
        onExport={handleExport}
        onDuplicate={handleDuplicate}
        stageRef={stageRef}
      />
    </div>
  );
}
