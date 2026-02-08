"use client";

import { Eye, EyeOff, Lock, Unlock, Trash2, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCallback, useRef } from "react";

export default function LayersPanel({
  layers,
  selectedLayerId,
  onSelectLayer,
  onUpdateLayer,
  onRemoveLayer,
  onReorderLayers,
}) {
  const dragItem = useRef(null);
  const dragOverItem = useRef(null);

  const reversedLayers = [...layers].reverse();

  const handleDragStart = (index) => {
    dragItem.current = index;
  };

  const handleDragEnter = (index) => {
    dragOverItem.current = index;
  };

  const handleDragEnd = () => {
    if (dragItem.current === null || dragOverItem.current === null) return;
    const realFrom = layers.length - 1 - dragItem.current;
    const realTo = layers.length - 1 - dragOverItem.current;
    if (realFrom !== realTo) {
      onReorderLayers(realFrom, realTo);
    }
    dragItem.current = null;
    dragOverItem.current = null;
  };

  const getLayerIcon = (type) => {
    switch (type) {
      case "text":
        return "T";
      case "device":
        return "D";
      case "image":
        return "I";
      case "background":
        return "B";
      default:
        return "L";
    }
  };

  return (
    <div className="flex flex-col">
      <div className="px-3 py-2 text-xs font-semibold text-neutral-400 uppercase tracking-wider border-b border-neutral-700">
        Layers
      </div>
      <div className="flex-1 overflow-y-auto">
        {reversedLayers.map((layer, index) => {
          const isSelected = layer.id === selectedLayerId;
          return (
            <div
              key={layer.id}
              className={`flex items-center gap-1 px-2 py-1.5 cursor-pointer border-b border-neutral-800 transition-colors ${
                isSelected
                  ? "bg-primary/20 border-l-2 border-l-primary"
                  : "hover:bg-neutral-800"
              }`}
              onClick={() => onSelectLayer(layer.id)}
              draggable={layer.type !== "background"}
              onDragStart={() => handleDragStart(index)}
              onDragEnter={() => handleDragEnter(index)}
              onDragEnd={handleDragEnd}
              onDragOver={(e) => e.preventDefault()}
            >
              {layer.type !== "background" && (
                <GripVertical className="h-3 w-3 text-neutral-500 cursor-grab shrink-0" />
              )}
              {layer.type === "background" && <div className="w-3" />}
              <div className="w-5 h-5 rounded bg-neutral-700 flex items-center justify-center text-[10px] font-bold text-neutral-300 shrink-0">
                {getLayerIcon(layer.type)}
              </div>
              <span className="text-xs text-neutral-300 truncate flex-1">
                {layer.name}
              </span>
              <div className="flex items-center gap-0.5 shrink-0">
                <button
                  className="p-0.5 hover:bg-neutral-700 rounded"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateLayer(layer.id, { visible: !layer.visible });
                  }}
                >
                  {layer.visible ? (
                    <Eye className="h-3 w-3 text-neutral-400" />
                  ) : (
                    <EyeOff className="h-3 w-3 text-neutral-600" />
                  )}
                </button>
                <button
                  className="p-0.5 hover:bg-neutral-700 rounded"
                  onClick={(e) => {
                    e.stopPropagation();
                    onUpdateLayer(layer.id, { locked: !layer.locked });
                  }}
                >
                  {layer.locked ? (
                    <Lock className="h-3 w-3 text-neutral-400" />
                  ) : (
                    <Unlock className="h-3 w-3 text-neutral-600" />
                  )}
                </button>
                {layer.type !== "background" && (
                  <button
                    className="p-0.5 hover:bg-red-900/50 rounded"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveLayer(layer.id);
                    }}
                  >
                    <Trash2 className="h-3 w-3 text-neutral-500 hover:text-red-400" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
