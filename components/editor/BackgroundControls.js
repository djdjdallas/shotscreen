"use client";

import { GRADIENT_PRESETS } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Upload } from "lucide-react";

export default function BackgroundControls({ backgroundLayer, onUpdateLayer }) {
  const [tab, setTab] = useState("solid");

  if (!backgroundLayer) return null;

  const handleColorChange = (color) => {
    onUpdateLayer(backgroundLayer.id, {
      fill: color,
      gradientColors: null,
      backgroundImage: null,
    });
  };

  const handleGradient = (gradient) => {
    onUpdateLayer(backgroundLayer.id, {
      gradientColors: gradient.colors,
      fill: null,
      backgroundImage: null,
    });
  };

  const handleImageUpload = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (ev) => {
          onUpdateLayer(backgroundLayer.id, {
            backgroundImage: ev.target.result,
            fill: null,
            gradientColors: null,
          });
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const solidColors = [
    "#ffffff",
    "#f8fafc",
    "#f1f5f9",
    "#e2e8f0",
    "#0f172a",
    "#171717",
    "#1e3a5f",
    "#1e40af",
    "#7c3aed",
    "#db2777",
    "#dc2626",
    "#ea580c",
    "#16a34a",
    "#0891b2",
  ];

  return (
    <div className="space-y-3">
      <div className="flex gap-1 bg-neutral-800 rounded-md p-0.5">
        {["solid", "gradient", "image"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 text-[10px] py-1.5 rounded capitalize transition-colors ${
              tab === t
                ? "bg-neutral-700 text-white"
                : "text-neutral-400 hover:text-neutral-300"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "solid" && (
        <div className="space-y-2">
          <div className="grid grid-cols-7 gap-1.5">
            {solidColors.map((color) => (
              <button
                key={color}
                onClick={() => handleColorChange(color)}
                className={`w-full aspect-square rounded border transition-all ${
                  backgroundLayer.fill === color && !backgroundLayer.gradientColors
                    ? "border-primary ring-1 ring-primary"
                    : "border-neutral-600 hover:border-neutral-400"
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <div>
            <label className="text-[10px] text-neutral-500 block mb-1">
              Custom Color
            </label>
            <input
              type="color"
              value={backgroundLayer.fill || "#ffffff"}
              onChange={(e) => handleColorChange(e.target.value)}
              className="w-full h-8 rounded cursor-pointer border border-neutral-700"
            />
          </div>
        </div>
      )}

      {tab === "gradient" && (
        <div className="grid grid-cols-2 gap-2">
          {GRADIENT_PRESETS.map((gradient) => (
            <button
              key={gradient.id}
              onClick={() => handleGradient(gradient)}
              className={`h-12 rounded-md border transition-all ${
                backgroundLayer.gradientColors &&
                backgroundLayer.gradientColors[0] === gradient.colors[0]
                  ? "border-primary ring-1 ring-primary"
                  : "border-neutral-600 hover:border-neutral-400"
              }`}
              style={{
                background: `linear-gradient(135deg, ${gradient.colors[0]}, ${gradient.colors[1]})`,
              }}
              title={gradient.name}
            />
          ))}
        </div>
      )}

      {tab === "image" && (
        <div className="space-y-2">
          <Button
            variant="outline"
            size="sm"
            className="w-full h-9 text-xs gap-1.5"
            onClick={handleImageUpload}
          >
            <Upload className="h-3.5 w-3.5" />
            {backgroundLayer.backgroundImage ? "Replace Image" : "Upload Image"}
          </Button>
          {backgroundLayer.backgroundImage && (
            <Button
              variant="ghost"
              size="sm"
              className="w-full h-7 text-xs text-red-400 hover:text-red-300"
              onClick={() =>
                onUpdateLayer(backgroundLayer.id, {
                  backgroundImage: null,
                  fill: "#ffffff",
                })
              }
            >
              Remove Image
            </Button>
          )}
        </div>
      )}
    </div>
  );
}
