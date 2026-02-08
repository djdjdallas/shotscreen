"use client";

import { Slider } from "@/components/ui/slider";
import { FONTS } from "@/lib/constants";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AlignLeft, AlignCenter, AlignRight, Bold, Type } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function PropertiesPanel({ layer, onUpdateLayer }) {
  if (!layer) {
    return (
      <div className="px-3 py-2">
        <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
          Properties
        </div>
        <p className="text-xs text-neutral-500">Select a layer to edit</p>
      </div>
    );
  }

  const handleNumberChange = (prop, value) => {
    const num = parseFloat(value);
    if (!isNaN(num)) {
      onUpdateLayer(layer.id, { [prop]: num });
    }
  };

  return (
    <div className="px-3 py-2 overflow-y-auto">
      <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3 border-b border-neutral-700 pb-2">
        Properties
      </div>

      {/* Position and Size */}
      {layer.type !== "background" && (
        <div className="space-y-2 mb-4">
          <div className="text-[10px] font-semibold text-neutral-500 uppercase">
            Transform
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-neutral-500 block mb-0.5">X</label>
              <input
                type="number"
                value={Math.round(layer.x)}
                onChange={(e) => handleNumberChange("x", e.target.value)}
                className="w-full h-7 px-2 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-200 focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-[10px] text-neutral-500 block mb-0.5">Y</label>
              <input
                type="number"
                value={Math.round(layer.y)}
                onChange={(e) => handleNumberChange("y", e.target.value)}
                className="w-full h-7 px-2 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-200 focus:outline-none focus:border-primary"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-neutral-500 block mb-0.5">
                Rotation
              </label>
              <input
                type="number"
                value={Math.round(layer.rotation || 0)}
                onChange={(e) => handleNumberChange("rotation", e.target.value)}
                className="w-full h-7 px-2 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-200 focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-[10px] text-neutral-500 block mb-0.5">
                Opacity
              </label>
              <Slider
                value={[layer.opacity ?? 1]}
                min={0}
                max={1}
                step={0.01}
                onValueChange={([v]) => onUpdateLayer(layer.id, { opacity: v })}
                className="mt-2"
              />
            </div>
          </div>
        </div>
      )}

      {/* Text-specific controls */}
      {layer.type === "text" && (
        <div className="space-y-3">
          <div className="text-[10px] font-semibold text-neutral-500 uppercase">
            Text
          </div>
          <textarea
            value={layer.text}
            onChange={(e) =>
              onUpdateLayer(layer.id, { text: e.target.value })
            }
            rows={3}
            className="w-full px-2 py-1.5 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-200 resize-none focus:outline-none focus:border-primary"
          />

          <div>
            <label className="text-[10px] text-neutral-500 block mb-1">Font</label>
            <Select
              value={layer.fontFamily}
              onValueChange={(v) =>
                onUpdateLayer(layer.id, { fontFamily: v })
              }
            >
              <SelectTrigger className="h-7 text-xs bg-neutral-800 border-neutral-700 text-neutral-200">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {FONTS.map((font) => (
                  <SelectItem key={font} value={font} className="text-xs">
                    <span style={{ fontFamily: font }}>{font}</span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-neutral-500 block mb-1">
                Size
              </label>
              <input
                type="number"
                value={layer.fontSize || 48}
                min={8}
                max={200}
                onChange={(e) => handleNumberChange("fontSize", e.target.value)}
                className="w-full h-7 px-2 text-xs bg-neutral-800 border border-neutral-700 rounded text-neutral-200 focus:outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-[10px] text-neutral-500 block mb-1">
                Color
              </label>
              <input
                type="color"
                value={layer.fill || "#171717"}
                onChange={(e) =>
                  onUpdateLayer(layer.id, { fill: e.target.value })
                }
                className="w-full h-7 rounded cursor-pointer border border-neutral-700"
              />
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant={layer.fontStyle === "bold" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() =>
                onUpdateLayer(layer.id, {
                  fontStyle:
                    layer.fontStyle === "bold" ? "normal" : "bold",
                })
              }
            >
              <Bold className="h-3.5 w-3.5" />
            </Button>
            <div className="w-px h-5 bg-neutral-700 mx-0.5" />
            <Button
              variant={layer.align === "left" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => onUpdateLayer(layer.id, { align: "left" })}
            >
              <AlignLeft className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={layer.align === "center" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => onUpdateLayer(layer.id, { align: "center" })}
            >
              <AlignCenter className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={layer.align === "right" ? "default" : "ghost"}
              size="icon"
              className="h-7 w-7"
              onClick={() => onUpdateLayer(layer.id, { align: "right" })}
            >
              <AlignRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      )}

      {/* Device-specific: add screenshot */}
      {layer.type === "device" && (
        <div className="space-y-3">
          <div className="text-[10px] font-semibold text-neutral-500 uppercase">
            Device Screenshot
          </div>
          <Button
            variant="outline"
            size="sm"
            className="w-full h-8 text-xs"
            onClick={() => {
              const input = document.createElement("input");
              input.type = "file";
              input.accept = "image/*";
              input.onchange = (e) => {
                const file = e.target.files[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    onUpdateLayer(layer.id, {
                      screenshotSrc: ev.target.result,
                    });
                  };
                  reader.readAsDataURL(file);
                }
              };
              input.click();
            }}
          >
            {layer.screenshotSrc ? "Replace Screenshot" : "Add Screenshot"}
          </Button>
          {layer.screenshotSrc && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full h-7 text-xs text-red-400 hover:text-red-300"
              onClick={() =>
                onUpdateLayer(layer.id, { screenshotSrc: null })
              }
            >
              Remove Screenshot
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
